import React from "react";
import { useParams } from "react-router-dom";
import "./App.css";

import AbstractPage from "./AbstractPage";
import InstructionComponent from "../component/InstructionComponent";
import ToggleBoxComponent from "../component/ToggleBoxComponent";

class HomePage extends AbstractPage {
  constructor(props) {
    super(
      props,
      "Photon Patrol",
      `Displays all available resources of an interface.`
    );
  }

  pageContent() {
    return (
      <>
        <ToggleBoxComponent
          name={"About the Project"}
          content={
            <div className="flex text items-center">
              <div>
                Photon Patrol is an innovative project that combines the power
                of renewable energy with cutting-edge technology. The main
                component of this project is an advanced solar cell connected to
                an Arduino microcontroller and corresponding attachments. This
                allows the solar cell to automatically track the sun, ensuring
                optimal energy generation.
              </div>
            </div>
          }
          closeable={false}
          defaultValue={true}
        />
        <InstructionComponent />
      </>
    );
  }
}

export default HomePage;
