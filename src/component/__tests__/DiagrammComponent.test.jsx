import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import DiagrammComponent from "../DiagrammComponent";

describe("DiagrammComponent", () => {
  test("render and present", () => {
    render(<DiagrammComponent />);
  });
});
