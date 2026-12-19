import React from "react";
import "./App.css";
import LogoFull from "../assets/icon/LogoList";
import { Link } from "react-router-dom";
import ClockComponent from "../component/ClockComponent";

import request from "../lib/ServerRequest";

/**
 * AbstractPage
 * This React component serves as a template for other pages.
 * It includes a sidebar with navigation links and a header section.
 */
class AbstractPage extends React.Component {
  /**
   * Constructor method
   * @param {object} props - The properties passed to the component.
   * @param {string} name - The name of the page.
   * @param {string} description - The description of the page.
   */
  constructor(props, name, description) {
    super(props);

    this.name = name ?? ""; // Initialize the name property
    this.description = description ?? ""; // Initialize the description property
    this.handleLogout = this.handleLogout.bind(this);
  }

  async handleLogout() {
    await request.logout();
  }

  /**
   * Method to render the content of the page.
   * This method should be overridden by subclasses.
   * @returns {JSX.Element} The content of the page.
   */
  pageContent() {
    return <></>;
  }

  /**
   * Render method
   * This method returns the JSX that describes the UI of the component.
   * @returns {JSX.Element} The rendered component.
   */
  render() {
    return (
      <div className="background w-full h-full min-h-screen flex flex-row overflow-hidden">
        {/* Sidebar */}
        <div
          id="sidebar"
          className="sidebar flex flex-col justify-between fixed left-0 top-0 h-full"
        >
          <div>
            {/* Logo */}
            <div className="flex justify-center">
              <LogoFull />
            </div>
            {/* Home Link */}
            <Link className="w-full" to="/">
              <div className="sidebar-link">
                <img src="/sidebar_home.svg" alt="Home" />
                <div>Home</div>
              </div>
            </Link>
            {/* Overview Link */}
            <Link className="w-full" to="/device">
              <div className="sidebar-link">
                <img src="/sidebar_device.svg" alt="Overview" />
                <div>Overview</div>
              </div>
            </Link>
          </div>
          {/* Logout Link */}
          <div>
            <div onClick={this.handleLogout}>
              <div className="cursor-pointer sidebar-link">
                <img src="/logout.svg" alt="Logout" />
                <div>Logout</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Page Content */}
        <div className="page w-full text-black flex flex-col">
          {/* Header Section */}
          <div className="mb-3 h-40 flex flex-row systemBox justify-between">
            <div className="w-4/6 m-5">
              <p className="header-name">{this.name}</p>
              <p className="header-description">{this.description}</p>
            </div>

            {/* Clock Component */}
            <div className="flex items-center justify-center m-6">
              <ClockComponent />
            </div>
          </div>

          {/* Page Content */}
          {this.pageContent()}
        </div>
      </div>
    );
  }
}

export default AbstractPage;
