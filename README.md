# Photon Frontend Applications

## Components

### Components used

- JavaScript (JS): The primary programming language used for building the application.
- React: A JavaScript library for building user interfaces, particularly single-page applications.
- TailwindCSS: A utility-first CSS framework for rapidly building custom user interfaces.
- Vite: A build tool and development server that provides a fast and lean development experience for modern web
  projects.

### Testing Framework

- Jest: A JavaScript testing framework designed to ensure correctness of any JavaScript codebase, commonly used for
  testing React applications.

## Run Application

### Run build

> npm build

This command compiles the source code into a production-ready bundle. It optimizes the code, minifies assets, and
prepares everything for deployment.

### Run test page

> npm run dev

This command starts the development server. It watches for changes in your source files and reloads the browser
automatically, allowing you to see updates in real-time as you develop your application.

### Run test environment (jest)

> npm run test

This command executes the test suite using Jest. It runs all the test cases defined in your project to ensure that the
application behaves as expected and helps identify any issues or bugs.

## Explanation of the components

### PasswordComponent

The password component is used to make a password field displayable.
//Password field without id.
<PasswordComponent onInput={(input) => console.log(input)} />

//Password field with id.
<PasswordComponent
fieldId={"myAmazingInput"}
onInput={(input) => console.log(input)}
/>

| **Variable**  | **Function**                                                                                                          |
|---------------|-----------------------------------------------------------------------------------------------------------------------|
| `fieldId`     | Describes the id to be used for the html input field.                                                                 |
| `onInput`     | Passes the value out as soon as the value of the field changes. It is a function with a string as the transfer value. |
| `placeholder` | Placeholder to indicate which entry must be made.                                                                     |

