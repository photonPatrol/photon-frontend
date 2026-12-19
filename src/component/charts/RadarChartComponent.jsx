import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

/**
 * RadarChartComponent is a React component that renders a radar chart using the `recharts` library.
 * It takes in data values as props and visualizes them on a radar chart.
 *
 * @class
 * @extends {React.Component}
 */
class RadarChartComponent extends React.Component {
  /**
   * Constructs the RadarChartComponent.
   *
   * @param {Object} props - The props that were defined by the caller of this component.
   * @param {Array<Object>} props.values - The data to be displayed in the radar chart. Each object should have keys matching the `dataKey` attributes of the chart.
   */
  constructor(props) {
    super(props);
  }

  /**
   * Renders the RadarChartComponent.
   *
   * @returns {JSX.Element} The rendered radar chart component.
   */
  render() {
    const { values } = this.props;

    return (
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={values}>
          <defs>
            <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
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
          <PolarGrid />
          <PolarAngleAxis dataKey="name" />
          <PolarRadiusAxis />
          <Radar
            name="Alignment"
            dataKey="value"
            stroke="var(--DIAGRAM-1-OUT)"
            fill="url(#colorBar)"
            fillOpacity={0.75}
          />
        </RadarChart>
      </ResponsiveContainer>
    );
  }
}

export default RadarChartComponent;
