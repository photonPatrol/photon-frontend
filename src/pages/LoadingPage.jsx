import React from "react";
import "./App.css";
import LoaderComponent from "../component/LoaderComponent";

class LoadingPage extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="flex-col background background-move w-full min-h-screen flex justify-center items-center">
        <div className="mb-6">Waiting for service...</div>
        <LoaderComponent />
      </div>
    );
  }
}

export default LoadingPage;
