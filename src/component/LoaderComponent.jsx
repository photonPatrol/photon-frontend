import React from "react";

/**
 * Loader
 * This React component displays a loading spinner.
 */
class LoaderComponent extends React.Component {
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
        {/* Loading spinner */}
        <span className="loader"></span>
      </>
    );
  }
}

export default LoaderComponent;
