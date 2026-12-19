import React from "react";
import "./App.css";

class ErrorPage extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className="background background-move w-full min-h-screen flex justify-center items-center">
        Something went wrong, or no permissionm
      </div>
    );
  }
}

export default ErrorPage;
