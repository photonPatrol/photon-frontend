import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import CHARTS from "../ChartManager";

//mock the graphs with vi
vi.mock("../../charts/AreaChartComponent", () => ({
  default: ({ values, xName, yName }) => (
    <div
      data-testid="area-chart"
      data-values={JSON.stringify(values)}
      data-xname={xName}
      data-yname={yName}
    ></div>
  ),
}));

vi.mock("../../charts/BarChartComponent", () => ({
  default: ({ values, xName, yName }) => (
    <div
      data-testid="bar-chart"
      data-values={JSON.stringify(values)}
      data-xname={xName}
      data-yname={yName}
    ></div>
  ),
}));

//render the graphs with test data
describe("ChartManager", () => {
  test("renders AreaChart", () => {
    const { component: AreaChart } = CHARTS.AreaChart;
    const values = [1, 2, 3];
    const xName = "X Axis";
    const yName = "Y Axis";

    render(AreaChart(values, xName, yName));

    const areaChart = screen.getByTestId("area-chart");
    expect(areaChart).toBeInTheDocument();
    expect(areaChart).toHaveAttribute("data-values", JSON.stringify(values));
    expect(areaChart).toHaveAttribute("data-xname", xName);
    expect(areaChart).toHaveAttribute("data-yname", yName);
  });

  test("renders BarChart", () => {
    const { component: BarChart } = CHARTS.BarChart;
    const values = [1, 2, 3];
    const xName = "X Axis";
    const yName = "Y Axis";

    render(BarChart(values, xName, yName));

    const barChart = screen.getByTestId("bar-chart");
    expect(barChart).toBeInTheDocument();
    expect(barChart).toHaveAttribute("data-values", JSON.stringify(values));
    expect(barChart).toHaveAttribute("data-xname", xName);
    expect(barChart).toHaveAttribute("data-yname", yName);
  });
});
