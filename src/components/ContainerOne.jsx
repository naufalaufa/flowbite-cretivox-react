import PropTypes from "prop-types";

const ContainerOne = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid md:grid-cols-2 gap-3 mb-10">
      <div className="grid gap-5">
        <div className="bg-white p-4 py-10 rounded ">
          <p className="text-center mb-10 text-sm font-bold">Shares Details</p>
          {children[0]}
        </div>
        <div className="bg-white p-4 py-10 rounded">
          <p className="text-center font-bold my-5">Ages Details</p>
          {children[1]}
        </div>
      </div>
      <div className="bg-white p-4 rounded ">
        <p className="text-center mb-10 font-bold mt-6">Personality Details</p>
        {children[2]}
      </div>
    </div>
  );
};

ContainerOne.propTypes = {
  children: PropTypes.any,
};

export default ContainerOne;
