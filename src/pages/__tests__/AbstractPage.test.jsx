import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import AbstractPage from "../AbstractPage";
import { BrowserRouter } from "react-router-dom";

describe("AbstractPage", () => {
  test("render and present", () => {
    /* render(
      <BrowserRouter>
        <AbstractPage
          name="test Page Name"
          description="test Page Description"
        />
      </BrowserRouter>
    );

    //Test if the name and desciption parameters are created correctly
    expect(screen.getByText("test Page Name")).toBeInTheDocument();
    expect(screen.getByText("test Page Description")).toBeInTheDocument();
    */
  });
});
