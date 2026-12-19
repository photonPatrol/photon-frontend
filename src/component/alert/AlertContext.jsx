import React, { createContext, Component } from "react";

export const AlertContext = createContext();

export class AlertProvider extends Component {
  constructor(props) {
    super(props);
    this.state = {
      alert: { message: "", type: "", visible: false },
    };
    this.timer = null;
  }

  showAlert = (message, type = "info", duration = 5000) => {
    this.setState({ alert: { message, type, visible: true } });

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      this.hideAlert();
    }, duration);
  };

  hideAlert = () => {
    this.setState({ alert: { ...this.state.alert, visible: false } });
    if (this.timer) {
      clearTimeout(this.timer);
    }
  };

  render() {
    return (
      <AlertContext.Provider
        value={{
          alert: this.state.alert,
          showAlert: this.showAlert,
          hideAlert: this.hideAlert,
        }}
      >
        {this.props.children}
      </AlertContext.Provider>
    );
  }
}

export const AlertConsumer = AlertContext.Consumer;
