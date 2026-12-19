import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MemoryRouter } from "react-router-dom"; // Import MemoryRouter
import HomePage from "../HomePage";

describe("HomePage", () => {
  test("render and present", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
  });
});
