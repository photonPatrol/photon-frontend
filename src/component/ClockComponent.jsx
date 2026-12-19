import React from "react";

/**
 * class to show a clock
 */
class ClockComponent extends React.Component {
  constructor(props) {
    super(props);
    // Initial state with the current time and date
    this.state = {
      currentTime: new Date(),
    };
  }

  /**
   * componentDidMount is called when the component is inserted into the DOM
   */
  componentDidMount() {
    // Starts an interval that updates the time every second
    this.intervalId = setInterval(() => {
      // Updates the state with the current time
      this.setState({ currentTime: new Date() });
    }, 1000);
  }

  /**
   * componentWillUnmount is called before the component is removed from the DOM
   */
  componentWillUnmount() {
    // Stops the interval to avoid memory leaks
    clearInterval(this.intervalId);
  }

  /**
   * renders the html for the clock
   * @returns {Element}
   */
  render() {
    // Formats the time and date for display
    const formattedTime = this.state.currentTime.toLocaleTimeString();
    const formattedDate = this.state.currentTime.toLocaleDateString();

    // Renders the clock component with Tailwind CSS styling
    return (
      <div className="flex flex-col text-center" role="clock-container">
        <div role="clock-time" className="text text-xl">
          <span className="bold">Time</span> {formattedTime}
        </div>
        <div role="clock-date" className="text text-xl">
          <span className="bold">Date</span> {formattedDate}
        </div>
      </div>
    );
  }
}

export default ClockComponent;
