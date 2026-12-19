import React from "react";
import RadarChartComponent from "./charts/RadarChartComponent";
import request from "../lib/ServerRequest";

const params = ["lt", "lr", "lb", "ll"];

const PositionName = (measurement) => {
  switch (measurement) {
    case "lt":
      return "Top";
    case "lr":
      return "Right";
    case "lb":
      return "Bottom";
    case "ll":
      return "Left";
    default:
      return null;
  }
};

class AlignmentComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      latestUpdate: null,
      values: [],
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
    };
  }

  async update() {
    const { hardware } = this.props;
    const data = new Array();

    for (const param of params) {
      try {
        const result = await request.getMeasurements(
          hardware,
          param,
          1,
          new Date().getTime() - 6000
        );

        data.push(
          result && {
            name: PositionName(param),
            value: result.average,
          }
        );
      } catch (error) {
        this.setState({
          values: [],
        });
        return;
      }
    }

    this.setState({
      latestUpdate: new Date(),
      values: data,
    });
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
    const { values, top, left, bottom, right } = this.state;

    const overviewField = (legend, value) => {
      return (
        <div className="m-1 w-full">
          <fieldset className="diagramm-metric">
            <legend>{legend}</legend>
            <div className="flex justify-center content">
              <div>{value}</div>
            </div>
          </fieldset>
        </div>
      );
    };

    return (
      <div
        className="w-full h-full flex flex-col text-center"
        role="diagramm-container">
        <div className="w-full mb-4">
          <div className="diagramm-text">Display of the irradiation</div>
          <div className="w-full text">
            This diagram shows how strongly the sun hits the individual sensors.
          </div>
        </div>
        <div className="w-full h-full  flex 2xl:mx-2">
          <div className=" w-full h-full flex flex-col items-center justify-center">
            {values.map((value) => overviewField(value.name, value.value))}
          </div>
          <div className="w-full h-96">
            <RadarChartComponent values={values} />
          </div>
        </div>
      </div>
    );
  }
}

export default AlignmentComponent;
