import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import ClockComponent from "../ClockComponent";

describe("ClockComponent", () => {
  test("render and present", () => {
    render(<ClockComponent />);

    //Check if container is present.
    const container = screen.queryByRole("clock-container");
    expect(container).toBeEnabled();
    expect(container).toBeVisible();

    //Check if time in container is present.
    const time = screen.queryByRole("clock-time");
    expect(time).toBeEnabled();
    expect(time).toBeVisible();

    //Check if date in container is present.
    const date = screen.queryByRole("clock-date");
    expect(date).toBeEnabled();
    expect(date).toBeVisible();
  });
});
