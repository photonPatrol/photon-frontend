import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import DeviceDiagrammPage from "../DeviceDiagrammPage";
import { MemoryRouter } from "react-router-dom";
import { AlertContext } from "../../component/alert/AlertContext";

describe("DeviceDiagrammPage", () => {
  test("render and present", () => {
    render(
      <AlertContext.Provider
        value={{
          alert: null,
          showAlert: () => {},
          hideAlert: () => {},
        }}>
        {" "}
        <MemoryRouter>
          <DeviceDiagrammPage />
        </MemoryRouter>
      </AlertContext.Provider>
    );
  });
});
