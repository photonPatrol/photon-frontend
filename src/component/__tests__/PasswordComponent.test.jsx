import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import userEvent from "@testing-library/user-event";

import PasswordComponent from "../PasswordComponent";

describe("PasswordComponent", () => {
  test("render and present", () => {
    render(<PasswordComponent />);

    // Check if the input is present.
    const input = screen.queryByRole("password-input");

    /**
     * Check if the input field is present, enabled, visible, and has type "password".
     * @type {HTMLInputElement}
     */
    expect(input).toBeEnabled();
    expect(input).toBeVisible();
    expect(input.type).toBe("password");

    // Check if the toggle button is present.
    const toggle = screen.queryByRole("password-toggle");

    /**
     * Check if the toggle button is present, enabled, and visible.
     * @type {HTMLButtonElement}
     */
    expect(toggle).toBeEnabled();
    expect(toggle).toBeVisible();

    // Simulate clicking on the toggle button to toggle password visibility.
    userEvent.click(toggle);
  });
});
