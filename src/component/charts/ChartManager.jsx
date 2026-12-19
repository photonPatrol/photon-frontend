import AreaChartComponent from "./AreaChartComponent";
import BarChartComponent from "./BarChartComponent";

/**
 * A dictionary of available chart types.
 * Each chart type contains its name and a component rendering function.
 *
 * @constant
 * @type {Object.<string, {name: string, component: Function}>}
 */
const CHARTS = {
  AreaChart: {
    /**
     * The name of the chart type.
     *
     * @type {string}
     */
    name: "Area Chart",

    /**
     * A function that returns a React component for the Area Chart.
     *
     * @param {Array<Object>} values - The data to be displayed in the chart.
     * @param {string} xName - The label for the X-axis.
     * @param {string} yName - The label for the Y-axis.
     * @param {string} name - Name of the box.
     * @returns {JSX.Element} The rendered AreaChartComponent.
     */
    component: (values, xName, yName, name) => (
      <AreaChartComponent
        values={values}
        xName={xName}
        yName={yName}
        name={name}
      />
    ),
  },
  BarChart: {
    /**
     * The name of the chart type.
     *
     * @type {string}
     */
    name: "Bar Chart",

    /**
     * A function that returns a React component for the Bar Chart.
     *
     * @param {Array<Object>} values - The data to be displayed in the chart.
     * @param {string} xName - The label for the X-axis.
     * @param {string} yName - The label for the Y-axis.
     * @param {string} name - Name of the box.
     * @returns {JSX.Element} The rendered BarChartComponent.
     */
    component: (values, xName, yName, name) => (
      <BarChartComponent
        values={values}
        xName={xName}
        yName={yName}
        name={name}
      />
    ),
  },
};

export default CHARTS;
