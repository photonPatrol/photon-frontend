import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import LoaderComponent from "../LoaderComponent";

describe("Loader", () => {
  test("render and present", () => {
    render(<LoaderComponent />);
  });
});
