import { IoIosPeople } from "react-icons/io";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { MdOutlineDone } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { RiUserShared2Fill } from "react-icons/ri";

const DataVisitor = () => {
  const { data: dataShared } = useQuery({
    queryKey: ["shared"],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/meta/shared`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SECRET_KEY}`,
          },
        }
      );
      return response.data;
    },
  });

  const { data: dataUser } = useQuery({
    queryKey: ["user"],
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

  const dataUserMappings = dataUser?.map((item) => item.user_data?.result?.id);
  const dataTableMappings = dataShared
    ?.map((item) => item.data.total)
    .reduce((acc, curr) => acc + curr, 0);

  let finished = 0;
  let unfinished = 0;

  if (dataUser && Array.isArray(dataUser)) {
    for (const item of dataUser) {
      if (item.user_data.result.finish === 1) {
        finished++;
      } else {
        unfinished++;
      }
    }
  }

  const dataVisitor = [
    {
      text: <p>Total Visitor</p>,
      number: <p className="font-bold text-xl">{dataUserMappings?.length}</p>,
      icon: (
        <div className="bg-blue-200 text-blue-800 p-2 rounded-full">
          <IoIosPeople size={30} />
        </div>
      ),
    },
    {
      text: <p>Total Shares</p>,
      number: <p className="font-bold text-xl">{dataTableMappings}</p>,
      icon: (
        <div className="bg-blue-200/30 text-blue-400 p-2 rounded-full ">
          <RiUserShared2Fill size={30} />
        </div>
      ),
    },
    {
      text: <p>Finished Game</p>,
      number: <p className="text-xl font-bold">{finished}</p>,
      icon: (
        <div className="bg-orange-100 text-orange-500 p-2 rounded-full">
          <MdOutlineDone size={30} />
        </div>
      ),
    },
    {
      text: <p>Unfinished Game</p>,
      number: <p className="font-bold text-xl">{unfinished}</p>,
      icon: (
        <div className="bg-pink-200 text-pink-900 p-2 rounded-full">
          <RxCross2 size={30} />
        </div>
      ),
    },
  ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full gap-4 m-auto mb-10">
        {dataVisitor?.map((item, idx) => {
          const { icon, text, number } = item;
          return (
            <div
              key={idx}
              className="flex shadow-sm shadow-slate-300 rounded-lg items-center gap-1 px-2 justify-start h-24 bg-white w-[300px] sm:w-full"
            >
              <span className="m-3">{icon}</span>
              <div>
                <span className="text-xs whitespace-nowrap">{text}</span>
                <span className="text-xs">{number}</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default DataVisitor;
