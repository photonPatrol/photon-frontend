import React, { Component } from "react";
import { AlertConsumer } from "./AlertContext";

class AlertBox extends Component {
  render() {
    return (
      <AlertConsumer>
        {({ alert, hideAlert }) => {
          if (!alert.visible) {
            return null;
          }

          return (
            <div className={`alert-box alert-${alert.type.toLowerCase()}`}>
              <div className="flex h-full w-full items-center">
                <span className="mx-3 text uppercase">{alert.type}</span>
                <span className="w-full">{alert.message}</span>
              </div>
              <button onClick={hideAlert}>X</button>
            </div>
          );
        }}
      </AlertConsumer>
    );
  }
}

export default AlertBox;
