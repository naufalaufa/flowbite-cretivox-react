import { useQuery } from "@tanstack/react-query";
import { Col, Spin } from "antd";
import axios from "axios";
import { Bar } from "react-chartjs-2";

const AnswerCount = () => {
  const { data: dataAnswer, isLoading } = useQuery({
    queryKey: ["question"],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/meta/question/data`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SECRET_KEY}`,
          },
        }
      );
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <>
        <Col className="grid min-h-screen place-content-center" span={24}>
          <Spin />
        </Col>
      </>
    );
  }

  const data = {
    labels: [
      "Question 1",
      "Question 2",
      "Question 3",
      "Question 4",
      "Question 5",
      "Question 6",
      "Question 7",
      "Question 8",
      "Question 9",
      "Question 10",
      "Question 11",
      "Question 12",
      "Question 13",
      "Question 14",
    ],
    datasets: [
      {
        label: "A",
        data: dataAnswer?.answer_count["a"],
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgb(255, 99, 132)",
        borderWidth: 1,
      },
      {
        label: "B",
        data: dataAnswer?.answer_count["b"],
        backgroundColor: "rgba(255, 159, 64, 0.2)",
        borderColor: "rgb(255, 159, 64)",
        borderWidth: 1,
      },
      {
        label: "C",
        data: dataAnswer?.answer_count["c"],
        backgroundColor: "rgba(255, 205, 86, 0.2)",
        borderColor: "rgb(255, 205, 86)",
        borderWidth: 1,
      },
      {
        label: "D",
        data: dataAnswer?.answer_count["d"],
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgb(75, 192, 192)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <div className="bg-white p-28 my-5">
        <h1 className="text-center font-bold mb-5">Answer Count</h1>
        <div className="">
          <div className="bg-white lg:p-20 shadow-sm shadow-slate-700 rounded-md ">
            <Bar
              data={data}
              options={{
                plugins: {
                  legend: false,
                },
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AnswerCount;
