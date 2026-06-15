import React from "react";
import { Line, LineChart } from "recharts";

const result = [
  { id: 1, physics: 85, chemistry: 78, math: 92 },
  { id: 2, physics: 72, chemistry: 81, math: 76 },
  { id: 3, physics: 90, chemistry: 88, math: 95 },
  { id: 4, physics: 65, chemistry: 70, math: 68 },
  { id: 5, physics: 78, chemistry: 75, math: 82 },
  { id: 6, physics: 88, chemistry: 92, math: 89 },
  { id: 7, physics: 55, chemistry: 60, math: 58 },
  { id: 8, physics: 93, chemistry: 85, math: 91 },
  { id: 9, physics: 80, chemistry: 77, math: 84 },
  { id: 10, physics: 69, chemistry: 73, math: 71 },
];

const LineRechart = () => {
  return (
    <div>
      <LineChart
        style={{ width: "100%", aspectRatio: 1.618, maxWidth: 400 }}
        responsive
        data={result}
      >
        <Line dataKey={"math"}></Line>
        <Line dataKey={"physics"} stroke="red"></Line>
      </LineChart>
    </div>
  );
};

export default LineRechart;
