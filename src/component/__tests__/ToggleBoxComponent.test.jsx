import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import ToggleBoxComponent from "../ToggleBoxComponent";

describe("ToggleBox", () => {
  test("renders without crashing", () => {
    render(<ToggleBoxComponent />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  test("displays name when provided", () => {
    render(<ToggleBoxComponent name="Test Name" />);
    expect(screen.getByText("Test Name")).toBeInTheDocument();
  });

  test("does not display name when not provided", () => {
    render(<ToggleBoxComponent />);
    expect(screen.queryByText("Test Name")).not.toBeInTheDocument();
  });

  test("displays content when open", () => {
    render(<ToggleBoxComponent defaultValue={true} content="Test Content" />);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  test("does not display content when closed", () => {
    render(<ToggleBoxComponent defaultValue={false} content="Test Content" />);
    expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
  });

  test("toggles content visibility on button click", () => {
    render(<ToggleBoxComponent content="Test Content" />);
    const button = screen.getByRole("button");
    expect(screen.queryByText("Test Content")).not.toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.getByText("Test Content")).toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
  });

  test("shows 'Show' when closed and 'Hide' when open", () => {
    render(<ToggleBoxComponent defaultValue={false} />);
    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("Show");

    fireEvent.click(button);
    expect(button).toHaveTextContent("Hide");
  });

  test("closeable prop works correctly", () => {
    render(<ToggleBoxComponent closeable={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
