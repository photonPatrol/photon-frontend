import React, { Component } from "react";

/**
 * Represents a password input component with a toggle button to show/hide the password.
 * @extends React.Component
 */
class PasswordComponent extends Component {
  constructor(props) {
    super(props);

    /**
     * The state of the component.
     * @type {object}
     * @property {string} password - The current value of the password input.
     * @property {boolean} showPassword - Indicates whether the password is visible or not.
     */
    this.state = {
      password: "",
      showPassword: false,
    };
  }

  /**
   * Event handler for input change.
   * Updates the password state with the new value.
   * @param {object} event - The input change event.
   */
  handleInputChange = (event) => {
    const changedInput = event.target.value;
    const { onInput } = this.props;

    if (onInput != null) {
      onInput(changedInput);
    }

    this.setState({ password: changedInput });
  };

  /**
   * Event handler for toggling password visibility.
   * Toggles the showPassword state.
   */
  togglePasswordVisibility = () => {
    this.setState((prevState) => ({ showPassword: !prevState.showPassword }));
  };

  render() {
    const { fieldId, placeholder } = this.props;
    const { password, showPassword } = this.state;

    return (
      <div className="w-full flex text bold relative">
        <input
          className="w-full mr-8"
          role="password-input"
          id={fieldId}
          type={showPassword ? "text" : "password"}
          value={password}
          placeholder={placeholder}
          onChange={this.handleInputChange}
        />
        <div
          className={"password-button"}
          role="password-toggle"
          onClick={this.togglePasswordVisibility}>
          <img src={showPassword ? "/eye_cross.svg" : "/eye.svg"} />
        </div>
      </div>
    );
  }
}

export default PasswordComponent;
