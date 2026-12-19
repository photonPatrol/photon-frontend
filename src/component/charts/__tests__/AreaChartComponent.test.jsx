import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test, beforeAll } from "vitest";
import AreaChartComponent from "../AreaChartComponent.jsx";

beforeAll(() => {
  global.ResizeObserver = class {
    constructor(callback) {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe("AreaChartComponent", () => {
  const mockData = [
    { time: "2021-01-01", value: 100 },
    { time: "2021-01-02", value: 200 },
    { time: "2021-01-03", value: 300 },
  ];

  test("renders without crashing", () => {
    render(<AreaChartComponent values={mockData} xName="Date" yName="Value" />);
  });
});
