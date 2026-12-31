import { useState } from 'react'
import { NavItem } from '../../components/NavItem/NavItem.tsx'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.tsx'
import { Switch } from '../../components/Switch/Switch.tsx'
import { Group } from '../Group.tsx'
import styles from '../Gallery.module.css'

const segments = [
  { value: 'units', label: 'Units' },
  { value: 'revenue', label: 'Revenue' },
] as const

export default function Navigation() {
  const [segment, setSegment] = useState<'units' | 'revenue'>('units')
  return (
    <>
      <Group title="Nav item">
        <div className={styles.nav}>
          <NavItem href="#a" icon="layout-dashboard" label="Default" />
          <NavItem href="#b" icon="package" label="Active" count={7} active />
        </div>
      </Group>
      <Group title="Segmented control">
        <SegmentedControl label="Measure" options={segments} value={segment} onChange={setSegment} />
      </Group>
      <Group title="Switch">
        <Switch label="On" defaultChecked />
        <Switch label="Off" />
      </Group>
    </>
  )
}
