import { Bar } from "react-chartjs-2";
import {
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  BarElement,
  Legend,
} from "chart.js";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Col, Spin } from "antd";

ChartJS.register(CategoryScale, LinearScale, Tooltip, BarElement, Legend);

const Location = () => {
  const { data: dataLocation, isLoading } = useQuery({
    queryKey: ["location"],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/meta/user`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SECRET_KEY}`,
          },
        }
      );
      return response.data;
    },
  });

  if (isLoading)
    return (
      <>
        <Col span={24} className="min-h-screen grid place-content-center">
          <Spin />
        </Col>
      </>
    );

  const domisiliCounts = {};
  dataLocation.forEach((item) => {
    const domisili = item.user_data.domisili;
    domisiliCounts[domisili] = (domisiliCounts[domisili] || 0) + 1;
  });

  const labels = Object.keys(domisiliCounts);

  const data = {
    labels: labels.map((item) => item.toLowerCase()),
    datasets: [
      {
        axis: "y",
        data: labels?.map((label) => domisiliCounts[label]),
        fill: false,
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(255, 159, 64, 0.2)",
          "rgba(255, 205, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(201, 203, 207, 0.2)",
        ],
        borderColor: [
          "rgb(255, 99, 132)",
          "rgb(255, 159, 64)",
          "rgb(255, 205, 86)",
          "rgb(75, 192, 192)",
          "rgb(54, 162, 235)",
          "rgb(153, 102, 255)",
          "rgb(201, 203, 207)",
        ],
        borderWidth: 1,
      },
    ],
  };
  return (
    <>
      <Bar
        data={data}
        options={{
          plugins: {
            legend: false,
          },
        }}
      />
    </>
  );
};

export default Location;
