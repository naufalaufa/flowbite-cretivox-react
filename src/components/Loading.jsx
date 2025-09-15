import { Col, Spin } from "antd";

const Loading = () => {
  return (
    <>
      <Col span={24} className="min-h-screen grid place-content-center">
        <Spin />
      </Col>
    </>
  );
};

export default Loading;
