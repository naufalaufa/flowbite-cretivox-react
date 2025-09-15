import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Spin } from "antd";
ChartJS.register(ArcElement, Tooltip, Legend, Filler);

const PersonalityDoughnatChart = () => {
  const { data: dataPersonality, isLoading } = useQuery({
    queryKey: ["personality"],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/meta/personality`,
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
        <div className="min-h-screen grid place-content-center">
          <Spin />
        </div>
      </>
    );

  const data = {
    labels: dataPersonality?.map((item) => item.data.name),
    datasets: [
      {
        data: dataPersonality?.map((item) => item.data.total),
        backgroundColor: [
          "rgb(255, 99, 132)",
          "rgb(54, 162, 235)",
          "rgb(255, 205, 826)",
          "rgb(255, 179, 71)",
          "rgb(155, 205, 86)",
          "rgb(100, 130, 70)",
          "rgb(300, 700, 86)",
          "rgb(105, 205, 86 , 600)",
        ],
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };
  return (
    <>
      <div className="lg:p-16">
        <Doughnut data={data} options={options} />
      </div>
    </>
  );
};

export default PersonalityDoughnatChart;
