import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import RadarChartComponent from "../RadarChartComponent.jsx";

beforeAll(() => {
  global.ResizeObserver = class {
    constructor(callback) {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});
describe("RadarChartComponent", () => {
  const mockData = [
    { time: "2021-01-01", value: 100},
    { time: "2021-01-02", value: 200},
    { time: "2021-01-03", value: 300},
  ];

  test("renders without crashing", () => {
    render(<RadarChartComponent values={mockData} xName="Date" yName="Value"/>);
  })

  test("render and present", () => {
    render(<RadarChartComponent />);
  });
});
