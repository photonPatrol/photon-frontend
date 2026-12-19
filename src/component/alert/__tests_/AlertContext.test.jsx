import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AlertProvider, AlertConsumer } from "../AlertContext.jsx";

// Mock component to consume AlertContext
const MockComponent = () => (
  <AlertConsumer>
    {({ alert, showAlert, hideAlert }) => (
      <>
        <div>
          {alert.visible && <span>{`${alert.type}: ${alert.message}`}</span>}
        </div>
        <button onClick={() => showAlert("Test Message", "success", 1000)}>
          Show Alert
        </button>
        <button onClick={hideAlert}>Hide Alert</button>
      </>
    )}
  </AlertConsumer>
);

describe("AlertProvider", () => {
  test("renders its children", () => {
    render(
      <AlertProvider>
        <div>Test Child</div>
      </AlertProvider>
    );
    expect(screen.getByText("Test Child")).toBeInTheDocument();
  });

  test("hideAlert hides the alert", () => {
    render(
      <AlertProvider>
        <MockComponent />
      </AlertProvider>
    );

    const showAlertButton = screen.getByText("Show Alert");
    showAlertButton.click();

    const hideAlertButton = screen.getByText("Hide Alert");
    hideAlertButton.click();

    expect(screen.queryByText(/success: Test Message/)).not.toBeInTheDocument();
  });
});
