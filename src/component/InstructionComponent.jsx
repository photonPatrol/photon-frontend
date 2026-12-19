import React from "react";
import ToggleBoxComponent from "./ToggleBoxComponent";
import { Link } from "react-router-dom";

/**
 * InstructionComponent
 * This React component displays a list of instructions within a ToggleBox.
 * It uses the React Router's Link component to navigate to the device manager page.
 */
class InstructionComponent extends React.Component {
  /**
   * Constructor method
   * @param {object} props - The properties passed to the component.
   */
  constructor(props) {
    super(props);
  }

  /**
   * Render method
   * This method returns the JSX that describes the UI of the component.
   * @returns {JSX.Element} The rendered component.
   */
  render() {
    return (
      <>
        <ToggleBoxComponent
          name={"Instruction"} // The name of the ToggleBox
          content={
            <div className="flex items-center justify-center m-6">
              <ol className="w-full text text-2xl list-decimal">
                <li>
                  Create the device in the
                  <Link to={`/device`}>
                    <span className="bold"> device manager </span>
                  </Link>
                  and select it
                </li>
                <li>Copy the token of the hardware</li>
                <li>
                  Use the token and flash it to the hardware so that it can send
                  a valid request
                </li>
                <li>
                  The measurement data of the selected hardware can now be
                  queried
                </li>
                <li>
                  Filters and changes to the hardware can be made in the
                  dashboard of the exact dataset
                </li>
              </ol>
            </div>
          } // The content of the ToggleBox
          closeable={false} // Determines if the ToggleBox is closeable
          defaultValue={true} // Determines the default state of the ToggleBox (open or closed)
        />
      </>
    );
  }
}

export default InstructionComponent;
