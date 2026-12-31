// Repairs two export faults in the supplied toy-biplane.glb and writes a corrected copy:
// 1. Most meshes are inside-out (their triangles are wound the wrong way).
// 2. Material colours hold sRGB values, but glTF expects linear ones, so they look washed out.
// Run: node scripts/fix-model.mjs
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const FLOAT = 5126
const UNSIGNED_INT = 5125
const JSON_START = 20

const glb = readFileSync('assets/images/toy-biplane.glb')
const jsonLength = glb.readUInt32LE(12)
const gltf = JSON.parse(glb.toString('utf8', JSON_START, JSON_START + jsonLength))
const bin = glb.subarray(JSON_START + jsonLength + 8)

const offsetOf = (accessor) =>
  (gltf.bufferViews[accessor.bufferView].byteOffset ?? 0) + (accessor.byteOffset ?? 0)

function signedVolume(position, index) {
  const point = (i) => {
    const at = offsetOf(position) + bin.readUInt32LE(offsetOf(index) + i * 4) * 12
    return [bin.readFloatLE(at), bin.readFloatLE(at + 4), bin.readFloatLE(at + 8)]
  }
  let volume = 0
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [point(i), point(i + 1), point(i + 2)]
    volume +=
      a[0] * (b[1] * c[2] - b[2] * c[1]) +
      a[1] * (b[2] * c[0] - b[0] * c[2]) +
      a[2] * (b[0] * c[1] - b[1] * c[0])
  }
  return volume / 6
}

const parts = gltf.meshes.flatMap((mesh) =>
  mesh.primitives.map((primitive) => ({
    position: gltf.accessors[primitive.attributes.POSITION],
    index: gltf.accessors[primitive.indices],
  })),
)
const insideOut = parts.filter(({ position, index }) => {
  assert.equal(position.componentType, FLOAT)
  assert.equal(index.componentType, UNSIGNED_INT)
  return signedVolume(position, index) < 0
})

// Several parts share one index buffer, so each buffer is flipped only once.
for (const start of new Set(insideOut.map(({ index }) => offsetOf(index)))) {
  const { index } = insideOut.find((part) => offsetOf(part.index) === start)
  for (let i = 0; i < index.count; i += 3) {
    const second = bin.readUInt32LE(start + (i + 1) * 4)
    bin.writeUInt32LE(bin.readUInt32LE(start + (i + 2) * 4), start + (i + 1) * 4)
    bin.writeUInt32LE(second, start + (i + 2) * 4)
  }
}
assert.ok(parts.every(({ position, index }) => signedVolume(position, index) > 0))

const toLinear = (value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
for (const { pbrMetallicRoughness: material } of gltf.materials) {
  const [r, g, b, alpha] = material.baseColorFactor
  material.baseColorFactor = [toLinear(r), toLinear(g), toLinear(b), alpha]
}

const text = JSON.stringify(gltf)
const json = Buffer.from(text.padEnd(Math.ceil(text.length / 4) * 4))
const header = Buffer.from(glb.subarray(0, JSON_START))
header.writeUInt32LE(JSON_START + json.length + 8 + bin.length, 8)
header.writeUInt32LE(json.length, 12)
const binHeader = glb.subarray(JSON_START + jsonLength, JSON_START + jsonLength + 8)

writeFileSync('assets/images/toy-biplane-fixed.glb', Buffer.concat([header, json, binHeader, bin]))
console.log(`Fixed ${insideOut.length} of ${parts.length} parts and ${gltf.materials.length} colours`)
