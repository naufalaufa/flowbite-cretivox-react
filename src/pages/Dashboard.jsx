import { useEffect, useState } from "react";
import { Table } from "antd";
import GenderChart from "../components/GenderChart";
import axios from "axios";
import HorizontalBarChart from "../components/HorizontalBarChart";
import HorizontalBarChart2 from "../components/HorizontalBarChart2";
import Navbar from "../components/Navbar";
import PersonalityDoughnatChart from "../components/PersonalityDoughnatChart";
import DataVisitor from "../components/DataVisitor";
import Location from "../components/Location";
import AnswerCount from "../components/AnswerCount";
import ContainerOne from "../components/ContainerOne";
import ContainerTwo from "../components/ContainerTwo";

const Dashboard = () => {
  const [current, setCurrent] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [data, setData] = useState([]);

  localStorage.getItem("pin");

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/meta/user`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SECRET_KEY}`,
          },
        }
      );
      const { data } = response;
      setData(data);
      setTotalPages(totalPages);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const dataPaginationMappings2 = data?.map((item) => item.user_data);
  const datas = dataPaginationMappings2?.map((item, idx) => ({
    ...item,
    key: idx,
  }));

  const handleTableChange = (pagination) => {
    setCurrent(pagination.current);
  };

  const coloums = [
    {
      title: "No",
      dataIndex: "number",
      key: "number",
      width: "5%",
      render: (_, record, index) => {
        return <p className="text-xs">{index + 1}</p>;
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: "10%",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Domisili",
      dataIndex: "domisili",
      key: "domisili",
      width: "20%",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "Persona",
      dataIndex: "personality",
      key: "personality",
      width: "10%",
      render: (__, record) => {
        return <p>{record?.result?.personality}</p>;
      },
    },
    {
      title: "Total_score",
      dataIndex: "total_score",
      key: "total_score",
      width: "15%",
      render: (__, record) => {
        return <p>{record.result.total_score}</p>;
      },
    },
  ];

  return (
    <>
      <Navbar />
      <div className="p-4">
        <div className="p-4">
          <DataVisitor />
          <ContainerOne>
            <HorizontalBarChart />
            <HorizontalBarChart2 />
            <PersonalityDoughnatChart />
          </ContainerOne>
          <AnswerCount />
          <ContainerTwo>
            <GenderChart />
            <Location />
          </ContainerTwo>
          <div className="items-center justify-center h-48 mb-4 rounded bg-white dark:bg-gray-800">
            <Table
              dataSource={datas}
              pagination={{
                pageSize: 20,
              }}
              className="whitespace-nowrap w-full text-xs"
              columns={coloums}
              onChange={handleTableChange}
              scroll={{ x: true, y: true }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
