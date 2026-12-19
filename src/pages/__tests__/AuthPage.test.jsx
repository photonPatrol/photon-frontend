import React from "react";
import { render } from "@testing-library/react";
import { describe, test, vi } from "vitest";
import AuthPage from "../AuthPage";
import { AlertContext } from "../../component/alert/AlertContext";

describe("AuthPage", () => {
  test("render and present", () => {
    render(
      <AlertContext.Provider
        value={{
          alert: null,
          showAlert: () => {},
          hideAlert: () => {},
        }}
      >
        <AuthPage />
      </AlertContext.Provider>
    );
  });
});
