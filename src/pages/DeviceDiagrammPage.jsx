import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./App.css";
import ToggleBoxComponent from "../component/ToggleBoxComponent";
import DiagrammComponent from "../component/DiagrammComponent";

import request from "../lib/ServerRequest";
import EnumTypes from "../lib/EnumTypes";
import AbstractPage from "./AbstractPage";
import LoaderComponent from "../component/LoaderComponent";
import InstructionComponent from "../component/InstructionComponent";
import AlignmentComponent from "../component/AlignmentComponent";
import { AlertConsumer } from "../component/alert/AlertContext";

class DeviceDiagrammList extends AbstractPage {
  constructor(props) {
    super(
      props,
      `Device ${props.id}`,
      `Displays all available resources of an interface.`
    );

    this.state = {
      hardware: null,
      measurementList: null,
    };

    this.handleHardwareDelete = this.handleHardwareDelete.bind(this);
    this.handleHardwareActive = this.handleHardwareActive.bind(this);
  }

  async updateHardware() {
    const { id } = this.props;
    try {
      const hardware = await request.getHardware(id);
      const list = await request.getMeasurementList(hardware.token);
      this.setState({ hardware: hardware, measurementList: list });
    } catch (error) {
      //-> error
    }
  }

  async handleHardwareDelete(showAlert) {
    const { id } = this.props;
    const { navigate } = this.props;

    try {
      await request.deleteHardware(id);
      showAlert(`The hardware with the id ${id} was successfully deleted.`);
      navigate("/device");
    } catch (error) {
      //-> error
    }
  }

  async handleHardwareActive(showAlert) {
    const { id } = this.props;
    event.preventDefault();

    try {
      const hardware = await request.toggleHardware(id);
      this.setState({ hardware: hardware });

      showAlert(
        hardware.tokenIsActive
          ? "The hardware is now active."
          : "The hardware is now deactivated."
      );
    } catch (error) {
    }
  }

  componentDidMount() {
    this.updateHardware();
  }

  pageContent() {
    const { id } = this.props;
    const { hardware, measurementList } = this.state;

    if (!hardware) {
      return (
        <>
          <div className="w-full h-full flex justify-center items-center">
            <LoaderComponent />
          </div>
        </>
      );
    }

    let diagrammList = null;

    //Set information to install
    if (measurementList === null || measurementList.length == 0) {
      diagrammList = (
        <>
          <InstructionComponent />
        </>
      );
    } else {
      diagrammList =
        hardware.tokenIsActive &&
        measurementList
          .filter((diagramm) => EnumTypes.MeasurementRender.includes(diagramm))
          .map((diagramm) => (
            <ToggleBoxComponent
              name={EnumTypes.getMeasurementName(diagramm)}
              content={
                <DiagrammComponent
                  hardware={hardware.token}
                  measurement={diagramm}
                />
              }
            />
          ));

      hardware.tokenIsActive &&
        diagrammList.push(
          <ToggleBoxComponent
            name={EnumTypes.getMeasurementName("Irradiation display")}
            content={<AlignmentComponent hardware={hardware.token} />}
          />
        );
    }

    return (
      <>
        <AlertConsumer>
          {({ showAlert }) => (
            <>
              <ToggleBoxComponent
                name={"Hardware Info"}
                content={
                  <>
                    <div className="text flex flex-row flex-wrap justify-between">
                      <div className="scale-box">
                        <fieldset>
                          <legend>Id</legend>
                          <div className="content">{hardware.id}</div>
                        </fieldset>
                      </div>

                      <div className="scale-box">
                        <fieldset>
                          <legend>Created</legend>
                          <div className="content">
                            {new Date(
                              Date.parse(hardware.hardwareAdded)
                            ).toLocaleString()}
                          </div>
                        </fieldset>
                      </div>

                      <div className="scale-box">
                        <fieldset>
                          <legend>Mac-Address</legend>
                          <div className="content">
                            {hardware.macAddress ?? "No device connected"}
                          </div>
                        </fieldset>
                      </div>

                      <div className="scale-box">
                        <fieldset>
                          <legend>First connect</legend>
                          <div className="content">
                            {hardware.macAdded
                              ? new Date(
                                  Date.parse(hardware.macAdded)
                                ).toLocaleString()
                              : "No device connected"}
                          </div>
                        </fieldset>
                      </div>

                      <div className="scale-box">
                        <fieldset className="flex justify-between">
                          <legend>Hardware aktive</legend>
                          <div className="content">
                            The hardware is currently:
                            <span className="bold">
                              {" "}
                              {hardware.tokenIsActive
                                ? "active"
                                : "inactive"}{" "}
                            </span>
                          </div>
                          <label className="switch">
                            <input
                              checked={hardware.tokenIsActive ? "checked" : ""}
                              type="checkbox"
                              onClick={() =>
                                this.handleHardwareActive(showAlert)
                              }
                            />
                            <span className="slider round"></span>
                          </label>
                        </fieldset>
                      </div>

                      <div className="scale-box">
                        <fieldset>
                          <legend>Token</legend>
                          <div className="content">{hardware.token}</div>
                        </fieldset>
                      </div>
                    </div>

                    <div className="scale-element w-full">
                      <button
                        onClick={() => this.handleHardwareDelete(showAlert)}>
                        Delete device
                      </button>
                    </div>
                  </>
                }
                defaultValue
              />
              {diagrammList}
            </>
          )}
        </AlertConsumer>
      </>
    );
  }
}

const DeviceDiagrammPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return <DeviceDiagrammList id={id} navigate={navigate} />;
};

export default DeviceDiagrammPage;
