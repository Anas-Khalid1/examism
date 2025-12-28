export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface MultiSeriesChartDataPoint {
  name: string;
  [key: string]: string | number;
}

export interface PieChartDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface BarChartDataPoint {
  name: string;
  value: number;
}
