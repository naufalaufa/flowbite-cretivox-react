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
import { Col, Spin } from "antd";
ChartJS.register(ArcElement, Tooltip, Legend, Filler);

const GenderChart = () => {
  const { data: dataAges, isLoading } = useQuery({
    queryKey: ["gender"],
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

  const genderDatas = dataAges?.map((item) => {
    return item?.user_data?.gender;
  });

  const countLaki = genderDatas?.filter((element) => element === "laki").length;
  const countPerempuan = genderDatas?.filter(
    (element) => element === "perempuan"
  ).length;

  if (isLoading)
    return (
      <>
        <Col
          span={24}
          className="grid min-h-screen place-content-center place-items-center"
        >
          <Spin />
        </Col>
      </>
    );

  const data = {
    labels: ["Laki-Laki", "Perempuan"],
    datasets: [
      {
        data: [countLaki, countPerempuan],
        backgroundColor: [
          "rgb(255, 99, 132)",
          "rgb(54, 162, 235)",
          "rgb(255, 205, 86)",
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

export default GenderChart;
