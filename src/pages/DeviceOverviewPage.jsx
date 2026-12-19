import React from "react";
import "./App.css";

import { Link } from "react-router-dom";
import AbstractPage from "./AbstractPage.jsx";

import request from "../lib/ServerRequest.js";
import LoaderComponent from "../component/LoaderComponent.jsx";
import { AlertConsumer } from "../component/alert/AlertContext";

class DeviceOverviewPage extends AbstractPage {
  constructor(props) {
    super(props, "Device list", "See and list all");

    this.state = {
      ipAddress: "",
      macAddress: "",
      devicePull: 0,
      devices: [],
      filterValue: "",
    };

    this.handleHardwareCreate = this.handleHardwareCreate.bind(this);
    this.handleHardwareReload = this.handleHardwareReload.bind(this);
    this.handleFilterChange = this.handleFilterChange.bind(this);
  }

  async updateHardwareList() {
    const hardwareList = await request.getHardwareList();

    this.setState((previous) => ({
      devicePull: previous.devicePull + 1,
      devices: hardwareList,
    }));
  }

  async handleHardwareCreate(showAlert) {
    try {
      const hardware = await request.createHardware();
      await this.updateHardwareList();

      showAlert(
        `The device with the ${hardware.id ?? 0} was successfully created`
      );
    } catch (error) {
    }
  }

  async handleHardwareReload(showAlert) {
    await this.updateHardwareList();

    showAlert(
      `The device list has been reloaded. A total of ${
        this.state.devices.length ?? 0
      } devices were found.`
    );
  }

  handleFilterChange(event) {
    this.setState({ filterValue: event.target.value });
  }

  componentDidMount() {
    this.updateHardwareList();
  }

  pageContent() {
    const { devicePull, devices, filterValue } = this.state;

    let filteredDevices = devices.filter(
      (device) =>
        device.id.toString().includes(filterValue) ||
        device.token.includes(filterValue)
    );

    let deviceList = null;

    if (devicePull == 0) {
      deviceList = (
        <>
          <div className="w-full h-full flex items-center justify-center">
            <LoaderComponent />
          </div>
        </>
      );
    } else if (devicePull > 0 && devices.length == 0) {
      deviceList = (
        <>
          <div className="m-5 text">
            No devices have been created yet, create the first one using the{" "}
            <span className="bold">create button</span>.
          </div>
        </>
      );
    } else {
      deviceList = (
        <div className="m-5">
          <div className="text-1 text-2xl bold line">Device List</div>
          <div className="w-full text my-5">
            Currently <span className="bold">{filteredDevices.length}</span>{" "}
            devices are displayed.
          </div>

          <table className="w-full text-1">
            <thead>
              <tr className="line text-2xl text-left">
                <th>Id</th>
                <th>Token</th>
                <th>State</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.map((device) => {
                const { id, token, tokenIsActive } = device;

                return (
                  <tr key={id} className="line">
                    <td className="bold text-center px-2">{id}</td>
                    <td className="break-all px-2">{token}</td>
                    <td className="px-2">
                      {tokenIsActive ? "active" : "inactive"}
                    </td>
                    <td className="px-2">
                      <Link to={`/device/${id}`}>
                        <div className="text-center button">Select</div>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }

    return (
      <>
        <AlertConsumer>
          {({ showAlert }) => (
            <div className="">
              <div className="round-box w-full flex flex-col">
                <div className="flex items-center bg-1 py-4">
                  <div className="w-full m-1">
                    <fieldset>
                      <legend>Filter</legend>
                      <input
                        className="w-full h-full"
                        placeholder={"Hardware id or token"}
                        value={filterValue}
                        onChange={this.handleFilterChange}
                      />
                    </fieldset>
                  </div>

                  <div className="flex h-16 mt-4 justify-around">
                    <button
                      onClick={() => this.handleHardwareCreate(showAlert)}>
                      Create
                    </button>
                    <button
                      onClick={() => this.handleHardwareReload(showAlert)}>
                      Reload
                    </button>
                  </div>
                </div>
                <div className="bg-2">{deviceList}</div>
              </div>
            </div>
          )}
        </AlertConsumer>
      </>
    );
  }
}

export default DeviceOverviewPage;
