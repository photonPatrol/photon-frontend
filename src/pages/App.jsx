import React from "react";
import "./App.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import request from "../lib/ServerRequest";
import EnumTypes from "../lib/EnumTypes";

import { AlertProvider } from "../component/alert/AlertContext";
import AlertBox from "../component/alert/AlertBox";

import DeviceOverviewPage from "./DeviceOverviewPage";
import DeviceDiagrammPage from "./DeviceDiagrammPage";
import HomePage from "./HomePage";
import AuthPage from "./AuthPage";
import ErrorPage from "./ErrorPage";
import LoadingPage from "./LoadingPage";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      pageState: EnumTypes.PageState.LOADING,
      authMode: EnumTypes.AuthMode.SETUP,
    };

    request.onUnauthorized(() => {
      this.setState({
        pageState: EnumTypes.PageState.NOT_AUTHED,
      });
    });
  }

  componentDidMount() {
    request.state().then((b) =>
      this.setState({
        pageState: b.validSession
          ? EnumTypes.PageState.AUTH
          : EnumTypes.PageState.NOT_AUTHED,
        authMode: b.registered
          ? EnumTypes.AuthMode.LOGIN
          : EnumTypes.AuthMode.SETUP,
      })
    );
  }

  handleAuthSuccess = () => {
    this.setState({
      pageState: EnumTypes.PageState.AUTH,
      authMode: EnumTypes.AuthMode.LOGIN,
    });
  };

  render() {
    const { pageState, authMode } = this.state;

    let routes = [];
    if (pageState === EnumTypes.PageState.LOADING) {
      routes = [<Route key="*" path="*" element={<LoadingPage />} />];
    } else if (pageState === EnumTypes.PageState.NOT_AUTHED) {
      routes = [
        <Route
          key="auth"
          path="/auth"
          element={
            <AuthPage
              type={authMode}
              successFunction={this.handleAuthSuccess}
            />
          }
        />,
        <Route key="*" path="*" element={<Navigate to="/auth" />} />,
      ];
    } else {
      routes = [
        <Route key="/" path="/" element={<HomePage />} />,
        <Route key="auth" path="/auth" element={<Navigate to="/" />} />,
        <Route key="device" path="/device" element={<DeviceOverviewPage />} />,
        <Route
          key="device/:id"
          path="/device/:id"
          element={<DeviceDiagrammPage />}
        />,
        <Route key="*" path="*" element={<ErrorPage />} />,
      ];
    }

    return (
      <AlertProvider>
        <Router>
          <Routes>{routes}</Routes>
          <AlertBox />
        </Router>
      </AlertProvider>
    );
  }
}

export default App;
