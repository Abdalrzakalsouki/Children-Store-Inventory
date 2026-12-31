import { Select } from '../../components/Select/Select.tsx'
import { TextField } from '../../components/TextField/TextField.tsx'
import { Group } from '../Group.tsx'

export default function Fields() {
  return (
    <>
      <Group title="Select">
        <Select aria-label="Supplier" icon="truck">
          <option>Tiny Steps Toys BV</option>
          <option>Nordic Play Supply</option>
        </Select>
      </Group>
      <Group title="Input field">
        <TextField label="Default" defaultValue="36" suffix="units" helper="Helper text" />
        <TextField label="Error" defaultValue="0" suffix="units" error="Error message" />
        <TextField label="Disabled" defaultValue="36" suffix="units" helper="Helper text" disabled />
      </Group>
    </>
  )
}
