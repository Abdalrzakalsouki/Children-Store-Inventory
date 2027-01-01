import type { ModelViewerElement } from '@google/model-viewer'
import { useEffect, useRef, useState } from 'react'
import modelUrl from '../../../assets/images/toy-biplane-fixed.glb?url'
import posterUrl from '../../../assets/images/toy-biplane-poster.webp'
import { Icon } from '../../components/Icon/Icon.tsx'
import { IconButton } from '../../components/IconButton/IconButton.tsx'
import { cx } from '../../lib/cx.ts'
import styles from './ToyViewer.module.css'

// The package types its element, but not its JSX tag, so React needs to be told about it.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<HTMLAttributes<ModelViewerElement>, ModelViewerElement> &
        Pick<ModelViewerElement, 'src' | 'alt'> & { class?: string }
    }
  }
}

const START_ANGLE = 35
const TILT = 72
const DISTANCE = '106%'
const STEP = 45
const FIT = 30

const viewHeight = (fieldOfView: number) => Math.tan((fieldOfView * Math.PI) / 360)
/** The field of view that shows half the height, which is exactly 2x zoom. */
const zoomedFrom = (fit: number) => (Math.atan(viewHeight(fit) / 2) * 360) / Math.PI

/** model-viewer draws with WebGL 2, and fails without an error event when the browser has none. */
const canDraw3D = () => document.createElement('canvas').getContext('webgl2') !== null

const orbit = (angle: number | string) => `${angle} ${TILT}deg ${DISTANCE}`

export function ToyViewer({ name }: { name: string }) {
  const ref = useRef<ModelViewerElement>(null)
  const angle = useRef(START_ANGLE)
  const [zoom, setZoom] = useState<'fit' | 'between' | 'max'>('fit')
  const [failed, setFailed] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    // about 1 MB, so it loads after the page
    const onError = () => setFailed(true)
    if (canDraw3D()) import('@google/model-viewer').catch(onError)
    else onError()

    const viewer = ref.current
    const onCameraChange = (event: Event) => {
      if (!viewer) return
      // model-viewer widens the maximum for narrow boxes but not the minimum, so keep them in step.
      const fit = viewer.getMaximumFieldOfView()
      const min = `${zoomedFrom(fit)}deg`
      if (viewer.minFieldOfView !== min) viewer.minFieldOfView = min

      const level = viewHeight(fit) / viewHeight(viewer.getFieldOfView())
      setZoom(level < 1.01 ? 'fit' : level > 1.99 ? 'max' : 'between')
      // After a drag, the buttons continue from where the user left the toy.
      if ((event as CustomEvent<{ source: string }>).detail.source === 'user-interaction') {
        angle.current = (viewer.getCameraOrbit().theta * 180) / Math.PI
      }
    }
    viewer?.addEventListener('camera-change', onCameraChange)
    viewer?.addEventListener('error', onError)
    return () => {
      viewer?.removeEventListener('camera-change', onCameraChange)
      viewer?.removeEventListener('error', onError)
    }
  }, [])

  // The camera turns, not the toy, so a smaller angle turns the toy to the right.
  const rotate = (degrees: number) => {
    if (!ref.current) return
    angle.current += degrees
    ref.current.cameraOrbit = orbit(`${angle.current}deg`)
  }

  const zoomTo = (fieldOfView: number) => {
    if (ref.current) ref.current.fieldOfView = `${fieldOfView}deg`
  }

  // Without the model, only its picture is left, so there is nothing to control.
  return (
    <div className={cx(styles.stage, failed && styles.failed, focused && styles.focused)}>
      <svg
        aria-hidden="true"
        className={cx(styles.ring, zoom !== 'fit' && styles.hidden)}
        width="244"
        height="54"
        viewBox="0 0 244 54"
      >
        <ellipse cx="119" cy="26" rx="117" ry="24" />
        <path d="M231 25l6 6 6-7" />
      </svg>
      <model-viewer
        ref={ref}
        class={styles.viewer}
        src={modelUrl}
        alt={`3D model of the ${name}`}
        camera-controls=""
        // CSS cannot see keyboard focus inside model-viewer from out here.
        onFocus={() => setFocused(!!ref.current?.shadowRoot?.activeElement?.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        disable-pan=""
        disable-tap=""
        interaction-prompt="none"
        touch-action="pan-y"
        camera-orbit={orbit(`${START_ANGLE}deg`)}
        min-camera-orbit={orbit('-Infinity')}
        max-camera-orbit={orbit('Infinity')}
        field-of-view={`${FIT}deg`}
        min-field-of-view={`${zoomedFrom(FIT)}deg`}
        max-field-of-view={`${FIT}deg`}
        tone-mapping="none"
        shadow-intensity="0.6"
        shadow-softness="1"
      >
        <img slot="poster" src={posterUrl} alt="" className={styles.poster} />
        {/* Replaces a default element in the centre that swallows drags. */}
        <div slot="pan-target" />
      </model-viewer>
      <div className={styles.zoom}>
        <IconButton
          icon="zoom-in"
          label="Zoom in"
          aria-disabled={zoom === 'max'}
          onClick={() => zoomTo(zoomedFrom(FIT))}
        />
        <IconButton icon="zoom-out" label="Zoom out" aria-disabled={zoom === 'fit'} onClick={() => zoomTo(FIT)} />
      </div>
      <div className={styles.rotate}>
        <IconButton icon="rotate-ccw" label="Rotate left" onClick={() => rotate(STEP)} />
        <span className={styles.hint}>
          <Icon name="rotate-3d" size={16} strokeWidth={2} />
          Drag to rotate
        </span>
        <IconButton icon="rotate-cw" label="Rotate right" onClick={() => rotate(-STEP)} />
      </div>
    </div>
  )
}
