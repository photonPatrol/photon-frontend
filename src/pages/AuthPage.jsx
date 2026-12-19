import React from "react";
import "./App.css";
import PasswordComponent from "../component/PasswordComponent";
import request from "../lib/ServerRequest";
import EnumTypes from "../lib/EnumTypes";
import { AlertConsumer } from "../component/alert/AlertContext";

const SINGLE_USER = "user";

class AuthPage extends React.Component {
  constructor(props) {
    super(props);

    this.handleSubmit = this.handleSubmit.bind(this);
    this.state = {
      password: "",
      repeatPassword: "",
    };
  }

  async handleSubmit(showAlert) {
    const { type } = this.props;
    const { password, repeatPassword } = this.state;
    const { successFunction } = this.props;

    const removeBoxContent = (elementId) => {
      const element = document.getElementById(elementId);
      if (!element) {
        return;
      }
      element.value = "tt";
    };

    if (type === EnumTypes.AuthMode.LOGIN) {
      removeBoxContent("password");
      if ((await request.login(SINGLE_USER, password)) !== true) {
        showAlert("Password is wrong!", "error");
        return;
      }
      showAlert("Welcome back!");
    } else {
      if (password !== repeatPassword) {
        removeBoxContent("repeat-password");
        showAlert("The given password don't match.");
        return;
      }

      const registerCode = await request.register(SINGLE_USER, password);

      if (registerCode === 406) {
        showAlert(
          "The password you have entered does not comply with the password guidelines of the system. (Minimum 8 and maximum 128 characters)",
          "error"
        );
        return;
      }

      if (registerCode !== 200) {
        showAlert("Something while processing the password went wrong");
        return;
      }
      showAlert("System setup was successfull.");
    }

    //Return if function is not present
    if (!successFunction) {
      return;
    }

    successFunction();
  }

  render() {
    const { type } = this.props;

    return (
      <AlertConsumer>
        {({ showAlert }) => (
          <div className="background background-move w-full min-h-screen flex justify-center items-center">
            <div className="w-5/6 lg:w-1/2 2xl:w-1/3 h-full">
              <div className="toggleBox">
                <div className="toggleBoxHead ,">
                  <img className="mx-5" src="/logo_full.svg" />
                </div>

                <div className="flex flex-col toggleBoxContent active items-center">
                  <div className="w-4/5 m-10">
                    <div className="mx-2 text">
                      {type === EnumTypes.AuthMode.SETUP ? (
                        <>
                          No system has been set up yet. Set up a{" "}
                          <span className="bold">new</span> password.
                        </>
                      ) : (
                        <>
                          System already set up, enter the valid system
                          password.
                        </>
                      )}
                    </div>

                    <fieldset className="mt-5">
                      <legend>Password</legend>

                      <PasswordComponent
                        fieldId={"password"}
                        onInput={(input) => this.setState({ password: input })}
                        placeholder={"Fancy private password"}
                      />
                    </fieldset>

                    {type === EnumTypes.AuthMode.SETUP && (
                      <fieldset className="mt-5">
                        <legend>Repeat Password</legend>

                        <PasswordComponent
                          fieldId={"repeat-password"}
                          onInput={(input) =>
                            this.setState({ repeatPassword: input })
                          }
                          placeholder={"Repeat, not copy your password"}
                        />
                      </fieldset>
                    )}
                  </div>

                  <button
                    className="mb-5 w-1/4"
                    onClick={() => this.handleSubmit(showAlert)}>
                    {type === EnumTypes.AuthMode.SETUP ? "Setup" : "Login"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AlertConsumer>
    );
  }
}

export default AuthPage;
