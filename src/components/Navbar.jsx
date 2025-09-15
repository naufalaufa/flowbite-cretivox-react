import { Button, Modal, message } from "antd";
import { useState } from "react";
import { CiLogout } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    message.success("Succes Logout");
    setTimeout(() => {
      window.location.reload();
    }, 1100);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCancelModal = () => {
    setIsModalOpen(false);
  };

  return (
    <header className="p-2">
      <div className="flex justify-end">
        <span
          onClick={handleOpenModal}
          className="bg-white p-2 rounded-lg shadow-sm mr-5 hover:bg-black hover:text-white cursor-pointer"
        >
          <CiLogout size={30} />
        </span>
        <Modal
          open={isModalOpen}
          onCancel={handleCancelModal}
          onOk={handleOpenModal}
          footer={
            <div className="my-5 mx-3 flex justify-end gap-3">
              <Button onClick={handleCancelModal}>Cancel</Button>
              <Button
                onClick={handleLogout}
                className="bg-blue-600 text-white flex items-center gap-1"
              >
                <p>Logout</p>
                <span>
                  <CiLogout />
                </span>
              </Button>
            </div>
          }
        >
          <p>Do you want to logout ?</p>
        </Modal>
      </div>
    </header>
  );
};

export default Navbar;
