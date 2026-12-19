import React from "react";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ChartLegendComponent } from "./ChartLegendComponent";

/**
 * A React component that renders an area chart using the Recharts library.
 *
 * @component
 * @example
 * const data = [
 *   { time: '2023-01', value: 400 },
 *   { time: '2023-02', value: 300 },
 *   { time: '2023-03', value: 200 },
 * ];
 * const xName = "Month";
 * const yName = "Value";
 * return <AreaChartComponent values={data} xName={xName} yName={yName} />;
 */
class AreaChartComponent extends React.Component {
  /**
   * Creates an instance of AreaChartComponent.
   *
   * @param {Object} props - The props that were defined by the caller of this component.
   * @param {Array<Object>} props.values - The data to be displayed in the chart.
   * @param {string} props.xName - The label for the X-axis.
   * @param {string} props.yName - The label for the Y-axis.
   */
  constructor(props) {
    super(props);
  }

  /**
   * Renders the area chart.
   *
   * @returns {JSX.Element} The rendered area chart component.
   */
  render() {
    const { values, xName, yName, name } = this.props;

    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          width={600}
          height={300}
          data={values}
          margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
          <defs>
            <linearGradient id="colorVolt" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--DIAGRAM-1-FILL-2)"
                stopOpacity={0.99}
              />
              <stop
                offset="95%"
                stopColor="var(--DIAGRAM-1-FILL-1)"
                stopOpacity={0.5}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            stroke="var(--DIAGRAM-STROKE-1)"
            strokeDasharray="5 5"
          />
          <XAxis
            dataKey="time"
            tick={{ fill: "var(--COLOR-3)" }}
            tickLine={{ stroke: "var(--COLOR-3)", strokeWidth: 1 }}
            axisLine={{ stroke: "var(--COLOR-3)", strokeWidth: 1 }}
            label={{
              value: xName ?? "",
            }}
          />
          <YAxis
            tick={{ fill: "var(--COLOR-3)" }}
            tickLine={{ stroke: "var(--COLOR-3)", strokeWidth: 1 }}
            axisLine={{ stroke: "var(--COLOR-3)", strokeWidth: 1 }}
            label={{
              value: yName ?? "",
              style: { textAnchor: "middle" },
              angle: -90,
              position: "left",
              offset: 0,
            }}
          />
          <Area
            name={name ?? ""}
            type="monotone"
            dataKey="value"
            stroke="var(--DIAGRAM-1-OUT)"
            fill="url(#colorVolt)"
            strokeWidth={3}
            isAnimationActive={false}
          />
          <Tooltip />
          <Legend content={<ChartLegendComponent />} />
        </AreaChart>
      </ResponsiveContainer>
    );
  }
}


export default AreaChartComponent;
