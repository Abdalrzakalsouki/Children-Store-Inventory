import { Area, AreaChart, CartesianGrid, ReferenceLine, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../../components/Card/Card.tsx'
import { ChartTooltip } from '../../components/ChartTooltip/ChartTooltip.tsx'
import { sales } from '../../data.ts'
import { formatChange } from '../../lib/format.ts'
import { useIsDesktop } from '../../lib/useMediaQuery.ts'
import styles from './SalesChart.module.css'

const { weeks, average } = sales
const lastIndex = weeks.length - 1

const domain = [250, 450]
const ticks = [250, 350, 450]

// Plot area measured in Figma: first grid line at 8px, baseline 28px above the bottom.
const plotTop = 8.5
const plotBottomGap = 27.5

type DotProps = { cx?: number; cy?: number; index?: number }

function WeekDot({ cx, cy, index }: DotProps) {
  const current = index === lastIndex
  return (
    <circle key={index} cx={cx} cy={cy} r={current ? 6.25 : 2} className={current ? styles.currentDot : styles.dot} />
  )
}

type TickProps = { x?: number | string; y?: number | string; index?: number; payload?: { value: number } }

function WeekTooltip({ active, label, coordinate, height }: {
  active?: boolean
  label?: string | number
  coordinate?: { x?: number }
  height: number
}) {
  const index = weeks.findIndex(({ week }) => week === label)
  if (!active || index < 0) return null

  const { week, units, dates } = weeks[index]
  const change = index > 0 ? ` · ${formatChange(units, weeks[index - 1].units)}` : ''
  const plotHeight = height - plotTop - plotBottomGap
  const y = plotTop + ((domain[1] - units) / (domain[1] - domain[0])) * plotHeight
  return (
    <div
      className={index === lastIndex ? styles.tooltipLast : styles.tooltip}
      style={{ left: coordinate?.x, top: y }}
    >
      <ChartTooltip title={`Week ${week} · ${dates}`} value={`${units} units sold${change}`} />
    </div>
  )
}

export function SalesChart() {
  const isDesktop = useIsDesktop()
  const height = isDesktop ? 378 : 180

  const renderTick = ({ x, y, index, payload }: TickProps) => {
    const current = index === lastIndex
    const week = `${isDesktop ? 'W' : ''}${payload?.value}${isDesktop && current ? ' · this week' : ''}`
    return (
      <text x={x} y={y} textAnchor="middle" className={current ? styles.currentTick : styles.tick}>
        {week}
      </text>
    )
  }

  return (
    <Card
      title="Units sold per week"
      subtitle="Last 6 weeks · all categories"
      className={styles.card}
      action={
        isDesktop && (
          <ul className={styles.legend}>
            <li>Units sold</li>
            <li className={styles.averageKey}>6-week average</li>
          </ul>
        )
      }
    >
      <AreaChart
        responsive
        data={weeks}
        style={{ width: '100%', height }}
        margin={{ top: plotTop, right: 0, bottom: 0, left: 0 }}
        aria-label="Units sold per week. Use the left and right arrow keys to read each week."
      >
        <CartesianGrid vertical={false} stroke="var(--color-chart-grid)" />
        <YAxis
          width={isDesktop ? 40 : 34}
          domain={domain}
          ticks={ticks}
          axisLine={false}
          tickLine={false}
          tickMargin={2}
          // Recharts sets its own grey unless it gets a fill.
          tick={{ className: styles.tick, fill: 'var(--color-text-tertiary)', dy: -1 }}
        />
        <XAxis
          dataKey="week"
          scale="band"
          height={plotBottomGap}
          interval={0}
          axisLine={{ stroke: 'var(--color-chart-axis)' }}
          tickLine={false}
          tickMargin={18}
          tick={renderTick}
        />
        <Tooltip
          cursor={false}
          isAnimationActive={false}
          position={{ x: 0, y: 0 }}
          content={(props) => (
            // Always present, so screen readers announce each week as it changes.
            <div role="status">
              <WeekTooltip {...props} height={height} />
            </div>
          )}
        />
        <Area
          type="bumpX"
          dataKey="units"
          stroke="var(--color-chart-line)"
          strokeWidth={2.5}
          fill="var(--color-chart-area)"
          fillOpacity={1}
          dot={WeekDot}
          activeDot={WeekDot}
          // Same as --duration-slow and --ease-enter; Recharts cannot read CSS variables here.
          animationDuration={280}
          animationEasing="cubic-bezier(0.2,0,0,1)"
        />
        <ReferenceLine
          y={average}
          stroke="var(--color-chart-average)"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
      </AreaChart>
      <table className="sr-only">
        <caption>Units sold per week, six-week average {average}</caption>
        <tbody>
          {weeks.map(({ week, units }) => (
            <tr key={week}>
              <th scope="row">Week {week}</th>
              <td>{units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
