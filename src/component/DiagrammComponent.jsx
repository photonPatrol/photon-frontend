import React from "react";

import LoaderComponent from "./LoaderComponent";

import request from "../lib/ServerRequest";
import CHARTS from "./charts/ChartManager";

import EnumTypes from "../lib/EnumTypes";
import FormatUtils from "../lib/FormatUtils";

const CHANGE = {
  NO: (
    <div className="diagramm-metric-icon">
      <img src="/strike.svg" className="w-full h-full" />
    </div>
  ),
  UP: (
    <div className="diagramm-metric-icon">
      <img src="/arrow_up.svg" className="w-full h-full up" />
    </div>
  ),
  DOWN: (
    <div className="diagramm-metric-icon">
      <img src="/arrow_down.svg" className="w-full h-full" />
    </div>
  ),
};

const Metric = (before, newValue) => {
  let changeToBefore = CHANGE.NO;

  if (before != null) {
    if (newValue > before.value) {
      changeToBefore = CHANGE.UP;
    }

    if (newValue < before.value) {
      changeToBefore = CHANGE.DOWN;
    }
  }

  return {
    value: newValue,
    change: changeToBefore,
  };
};

const UnitName = (measurement) => {
  switch (measurement) {
    case "v":
      return "Volt";
    case "c":
      return "mA";
    case "p":
      return "Power";
    default:
      return null;
  }
};

/**
 * class to show a clock
 */
class DiagrammComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      scale: EnumTypes.DiagrammRange.PAST_1,
      scaleArray: [],
      chart: CHARTS.AreaChart,
      latestUpdate: null,
      latest: -1,
      points: 0,
      min: Metric(null, 0),
      max: Metric(null, 0),
      average: Metric(null, 0),
      values: [],
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleChartChange = this.handleChartChange.bind(this);
  }

  async update(scale) {
    const { hardware, measurement } = this.props;
    let updateScale = null;

    const differenceTimestamp = new Date().getTime() - scale.time;
    let result = null;

    const reset = () => {
      this.setState({
        scale: scale,
        values: [],
      });
    };

    try {
      result = await request.getMeasurements(
        hardware,
        measurement,
        scale.group,
        differenceTimestamp
      );
    } catch (error) {
      reset();
      return;
    }

    if (!result.values) {
      reset();
      return;
    }

    const valueEntries = Object.entries(result.values);
    let values = valueEntries
      .map(([key, point]) => {
        return {
          time: key,
          value: point.value,
        };
      })
      .sort((x, y) => x.time - y.time);

    const last = Math.max(...values.map((key) => Number(key.time)));

    values = values.map((element) => {
      if (element.time < 0) {
        return null;
      }
      return {
        ...element,
        time: scale.displayTime(new Date(Number(element.time))),
      };
    });

    const { min, max, average } = this.state;

    this.setState({
      latest: last,
      min: Metric(min, result.min ?? 0),
      max: Metric(max, result.max ?? 0),
      average: Metric(average, result.average ?? 0),
      values: values,
      points: valueEntries.length,
      latestUpdate: new Date(),
      scale: updateScale ?? scale,
    });
  }

  handleChange(key) {
    this.update(EnumTypes.DiagrammRange[key]);
  }

  handleChartChange(chartKey) {
    this.setState({ chart: CHARTS[chartKey] });
  }

  componentDidMount() {
    const { interval } = this.props;

    this.update(this.state.scale);

    this.intervalId = setInterval(() => {
      this.update(this.state.scale);
    }, interval ?? 2500);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  render() {
    const measurement = this.props.measurement;
    const { scale, chart, latestUpdate, min, max, average, points, values } =
      this.state;

    const unit = UnitName(measurement);

    const diagramLoading = !values || Object.entries(values).length == 0;

    let diagramm;
    if (diagramLoading) {
      diagramm = (
        <>
          <div className="w-full h-full self-center mt-10 flex items-center justify-center">
            <LoaderComponent />
          </div>
        </>
      );
    } else {
      diagramm = (
        <>
          <div className="w-full">
            <div className="diagramm-text">Charts</div>

            <div className="w-full mb-3 text">
              Change the display of the visualised data. Currently selected{" "}
              <span className="bold">{chart.name}</span>.
            </div>
            <div className="w-full flex justify-around mb-2">
              {Object.keys(CHARTS).map((key) => {
                const selected = chart === CHARTS[key];

                return (
                  <div
                    key={key}
                    className={`option ${selected && "active"}`}
                    onClick={(event) => this.handleChartChange(key)}>
                    {CHARTS[key].name}
                  </div>
                );
              })}
            </div>

            <div className="w-full h-96">
              {chart.component(values, null, null, unit)}
            </div>
            <div className="text">
              Last updated:{" "}
              <span className="bold">
                {new Date(latestUpdate).toLocaleString()}
              </span>
            </div>
          </div>
        </>
      );
    }

    const overviewField = (legend, metric, unit) => {
      return (
        <div className="m-1 w-full">
          <fieldset className="diagramm-metric">
            <legend>{legend}</legend>
            <div className="flex items- justify-center content">
              {metric.change && <div>{metric.change}</div>}
              <div>
                {FormatUtils.fDecimal(metric.value) ?? metric} {unit}
              </div>
            </div>
          </fieldset>
        </div>
      );
    };

    let overview = null;
    if (!diagramLoading) {
      overview = (
        <>
          <div className="w-full">
            <div className="diagramm-text">Overview</div>
            <div className="w-full text">
              Shows a brief overview of the available data. The information
              refers to the graph shown
            </div>
            <div className="w-full flex flex-wrap xl:flex-nowrap justify-around items-center 2xl:flex-col">
              {overviewField("min", min, unit)}
              {overviewField("max", max, unit)}
              {overviewField("average", average, unit)}
              {overviewField("points", points)}
            </div>
          </div>
        </>
      );
    }

    // Renders the clock component with Tailwind CSS styling
    return (
      <div
        className="w-full h-full flex flex-col 2xl:flex-row text-center"
        role="diagramm-container">
        <div className="w-full 2xl:w-96 2xl:mx-2">
          <div className="diagramm-text">Time</div>
          <div className="w-full mb-3 text">
            Changes the resolution of the displayed data. Currently selected{" "}
            <span className="bold">{scale.name}</span>.
          </div>
          <div className="w-full flex flex-col xl:flex-row justify-around 2xl:flex-col">
            {Object.keys(EnumTypes.DiagrammRange).map((key) => {
              const selected = scale === EnumTypes.DiagrammRange[key];

              return (
                <div
                  key={key}
                  className={`option ${selected && "active"}`}
                  onClick={(event) => this.handleChange(key)}>
                  {EnumTypes.DiagrammRange[key].name}
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full 2xl:w-96 2xl:mx-2">{overview}</div>
        <div className="w-full h-full 2xl:mx-2">{diagramm}</div>
      </div>
    );
  }
}

export default DiagrammComponent;
