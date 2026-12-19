import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import AlertBox from "../AlertBox.jsx";
import { AlertProvider, AlertConsumer } from "../AlertContext.jsx";

// Mock component to trigger alerts
const MockComponent = () => (
  <AlertConsumer>
    {({ showAlert }) => (
      <button onClick={() => showAlert("Test Message", "success", 1000)}>
        Show Alert
      </button>
    )}
  </AlertConsumer>
);

describe("AlertBox", () => {
  test("renders without crashing", () => {
    render(
      <AlertProvider>
        <AlertBox />
      </AlertProvider>
    );
  });

  test("displays the alert message when alert is shown", () => {
    render(
      <AlertProvider>
        <MockComponent />
        <AlertBox />
      </AlertProvider>
    );

    fireEvent.click(screen.getByText("Show Alert"));
    expect(screen.getByText(/success/i)).toBeInTheDocument();
    expect(screen.getByText("Test Message")).toBeInTheDocument();
  });

  test("hides the alert message when the close button is clicked", () => {
    render(
      <AlertProvider>
        <MockComponent />
        <AlertBox />
      </AlertProvider>
    );

    fireEvent.click(screen.getByText("Show Alert"));
    expect(screen.getByText("Test Message")).toBeInTheDocument();

    fireEvent.click(screen.getByText("X"));
    expect(screen.queryByText("Test Message")).not.toBeInTheDocument();
  });

  test("alert hides automatically after the specified duration", async () => {
    render(
      <AlertProvider>
        <MockComponent />
        <AlertBox />
      </AlertProvider>
    );

    fireEvent.click(screen.getByText("Show Alert"));
    expect(screen.getByText("Test Message")).toBeInTheDocument();

    await waitFor(
      () => {
        expect(screen.queryByText("Test Message")).not.toBeInTheDocument();
      },
      { timeout: 1500 }
    );
  });

  test("does not render when there is no visible alert", () => {
    render(
      <AlertProvider>
        <AlertBox />
      </AlertProvider>
    );

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
