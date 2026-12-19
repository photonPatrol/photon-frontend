import React from "react";

/**
 * A React component that displays a toggleable box.
 * @component
 */
class ToggleBoxComponent extends React.Component {
  /**
   * Constructs the ToggleBox component.
   * @param {object} props - The properties passed to the component.
   */
  constructor(props) {
    super(props);

    /**
     * The component's state.
     * @type {{open: boolean}}
     */
    this.state = {
      open: props.defaultValue ?? false,
    };

    this.handleToggle = this.handleToggle.bind(this);
  }

  /**
   * Toggles the open state of the toggle box.
   */
  handleToggle() {
    this.setState((prevState) => ({
      open: !prevState.open,
    }));
  }

  /**
   * Renders the ToggleBox component.
   * @returns {JSX.Element} The rendered component.
   */
  render() {
    const { name, content, closeable } = this.props;
    const { open } = this.state;

    return (
      <div className={`w-full my-3 toggleBox ${open ? "active" : ""}`}>
        <div className="toggleBoxHead w-full flex items-center relative">
          {name && <div className="toggleBoxName">{name}</div>}
          {(closeable ?? true) && (
            <div className="absolute right-2">
              <button onClick={this.handleToggle}>
                {open ? "Hide" : "Show"}
              </button>
            </div>
          )}
        </div>
        {open && (
          <div className="toggleBoxContent active">
            {content && <div className="m-10">{content}</div>}
          </div>
        )}
      </div>
    );
  }
}

export default ToggleBoxComponent;
