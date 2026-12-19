import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import InstructionComponent from "../InstructionComponent";
import { MemoryRouter } from "react-router-dom";

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe("InstructionComponent", () => {
  test("render and present", () => {
    render(
      <MemoryRouter>
        <InstructionComponent />
      </MemoryRouter>
    );
  });
});
