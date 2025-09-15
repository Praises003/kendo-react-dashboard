import React from "react";
import { Chart, ChartSeries, ChartSeriesItem, ChartCategoryAxis, ChartCategoryAxisItem, ChartTitle } from "@progress/kendo-react-charts";
import "hammerjs"; // needed for touch gestures

const AnalyticsTab = () => {
  const categories = ["Q1", "Q2", "Q3", "Q4"];
  const sales = [100, 120, 180, 90];
  const expenses = [80, 100, 140, 70];

  return (
    <div className="analytics-container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* Sales Chart */}
        <div className="w-full">
          <Chart>
            <ChartTitle text="Quarterly Sales" />
            <ChartCategoryAxis>
              <ChartCategoryAxisItem categories={categories} />
            </ChartCategoryAxis>
            <ChartSeries>
              <ChartSeriesItem type="column" data={sales} name="Sales" />
            </ChartSeries>
          </Chart>
        </div>

        {/* Expenses Chart */}
        <div className="w-full">
          <Chart>
            <ChartTitle text="Quarterly Expenses" />
            <ChartCategoryAxis>
              <ChartCategoryAxisItem categories={categories} />
            </ChartCategoryAxis>
            <ChartSeries>
              <ChartSeriesItem type="line" data={expenses} name="Expenses" />
            </ChartSeries>
          </Chart>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;
