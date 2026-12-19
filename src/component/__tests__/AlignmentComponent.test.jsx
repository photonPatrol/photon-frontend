import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import AlignmentComponent from "../AlignmentComponent";

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe("AlignmentComponent", () => {
  test("render and present", () => {
    render(<AlignmentComponent />);
  });
});
