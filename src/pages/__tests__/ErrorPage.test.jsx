import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ErrorPage from "../ErrorPage";

describe("ErrorPage", () => {
  test("render and present", () => {
    render(<ErrorPage />);
  });
});
