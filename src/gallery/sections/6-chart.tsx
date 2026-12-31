import { ChartTooltip } from '../../components/ChartTooltip/ChartTooltip.tsx'
import { Group } from '../Group.tsx'

export default function Chart() {
  return (
    <Group title="Chart tooltip">
      <ChartTooltip title="Week 48 · 23–29 Nov" value="412 units sold · +8%" />
    </Group>
  )
}
