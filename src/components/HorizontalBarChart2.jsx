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

const HorizontalBarChart2 = () => {
  const { data: dataAges, isLoading } = useQuery({
    queryKey: ["Ages"],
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
        <Col span={24} className="grid min-h-screen place-content-center">
          <Spin />
        </Col>
      </>
    );

  const AgeCounts = {};
  dataAges.forEach((item) => {
    const age = item.user_data.age;
    AgeCounts[age] = (AgeCounts[age] || 0) + 1;
  });

  const labels = Object.keys(AgeCounts);

  const data = {
    labels: labels,
    datasets: [
      {
        axis: "y",
        label: "",
        data: labels?.map((age) => AgeCounts[age]),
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
            legend: {
              display: false,
            },
          },
          indexAxis: "y",
        }}
      />
    </>
  );
};

export default HorizontalBarChart2;
