import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import DeviceOverviewPage from "../DeviceOverviewPage";
import { BrowserRouter } from "react-router-dom";
import { AlertContext } from "../../component/alert/AlertContext";

describe("DeviceOverviewPage", () => {
  beforeAll(() => {
    // Mocking fetch using vi.fn
    global.fetch = vi.fn((url) => {
      return Promise.resolve({
        status: 200,
        json: () =>
          Promise.resolve([{ id: 1, token: "a1234", tokenIsActive: true }]),
      });
    });
  });

  afterAll(() => {
    vi.clearAllMocks();
  });

  test("render and present", async () => {
    render();
    render(
      <AlertContext.Provider
        value={{
          alert: null,
          showAlert: () => {},
          hideAlert: () => {},
        }}>
        <BrowserRouter>
          <DeviceOverviewPage />
        </BrowserRouter>
      </AlertContext.Provider>
    );
  });
});
