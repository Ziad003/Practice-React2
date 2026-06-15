import { use } from "react";
import Employe from "./Employe";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
const Employes = ({ makesPromise }) => {
  const employesDataObj = use(makesPromise);
  const employeData = employesDataObj.data;

  console.log(employeData);
  const employeWithMarks = employeData.map((info) => {
    const employe = {
      id: info.id,
      name: info.name,
      income: info.income,
      physics: info.marks.physics,
      math: info.marks.math,
      chemistry: info.marks.chemistry,
    };
    const avgMarks = (employe.physics + employe.math + employe.chemistry) / 3;
    employe.avgMarks = avgMarks;
    return employe;
  });
  return (
    <div>
      {employeWithMarks.map((info) => (
        <Employe info={info}></Employe>
      ))}
      <h3>Sowing in Chart:</h3>
      <BarChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={employeWithMarks}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey={"name"}></XAxis>
        <YAxis></YAxis>
        <Tooltip></Tooltip>
        <Legend></Legend>
        <Bar dataKey={'avgMarks'} radius={[10, 10, 0, 0]} fill="#8884d8" activeBar={{ fill: 'pink', stroke: 'blue' }}></Bar>
        <Bar dataKey={'math'} radius={[10, 10, 0, 0]} fill="#82ca9d" activeBar={{ fill: 'gold', stroke: 'purple' }}></Bar>
      </BarChart>
    </div>
  );
};

export default Employes;
