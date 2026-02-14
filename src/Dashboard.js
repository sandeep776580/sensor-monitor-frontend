import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/sensors")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{padding:"20px"}}>
      <h2>Sensor Dashboard</h2>
      <LineChart width={700} height={350} data={data}>
        <Line type="monotone" dataKey="temperature" stroke="#8884d8" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="id" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
}

export default Dashboard;
