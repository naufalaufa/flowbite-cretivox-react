import PropTypes from "prop-types";

const ContainerTwo = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid md:grid-cols-2 gap-4 mb-4">
      <div className="bg-white p-10 rounded shadow-sm">
        <p className="text-center font-bold my-10">Gender Details</p>
        {children[0]}
      </div>
      <div className="bg-white rounded shadow-sm  p-3">
        <p className="text-center font-bold mt-[68px] mb-20">
          Location Details
        </p>
        {children[1]}
      </div>
    </div>
  );
};

ContainerTwo.propTypes = {
  children: PropTypes.any,
};

export default ContainerTwo;
