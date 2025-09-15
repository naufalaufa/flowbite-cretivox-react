// import { IoIosPeople, IoMdWallet } from "react-icons/io";
// import { FaAmbulance, FaBed } from "react-icons/fa";
// import axios from "axios";
// import { useQuery } from "@tanstack/react-query";

// const DataVisitor = () => {
//   const { data: dataShared, error } = useQuery({
//     queryKey: ["shared"],
//     queryFn: async () => {
//       const response = await axios.get(
//         "http://api.kuistipistipis/meta/shared",
//         {
//           headers: {
//             Authorization: "Bearer boraxcahayaaprilianolehner",
//           },
//         }
//       );
//       return response.data;
//     },
//   });

//   console.log(dataShared);

//   const dataTableMappings = dataShared?.map((item) => item.data.total);
//   console.log(error);

//   const { data: dataUser } = useQuery({
//     queryKey: ["user"],
//     queryFn: async () => {
//       const response = await axios.get("http://192.168.1.3:3024/meta/user");
//       return response.data;
//     },
//   });

//   const dataUserMappings = dataUser?.map(
//     (item) => item.user_data?.result?.finish
//   );

//   // eslint-disable-next-line react-hooks/rules-of-hooks
//   const { data: dataPagination } = useQuery({
//     queryKey: ["pagination"],
//     queryFn: async () => {
//       const response = await axios.get(
//         "http://192.168.1.3:3024/meta/user/data?page=2&pageSize=20"
//       );
//       return response.data;
//     },
//     refetchOnWindowFocus: false,
//   });

//   const dataPaginationMappings = dataPagination.data?.map(
//     (item) => item?.user_data?.result?.finish
//   );

//   let finished = 0;
//   let unfinished = 0;

//   dataPaginationMappings.forEach((num) => {
//     if (num === 1) {
//       finished++;
//     } else if (num === 0) {
//       unfinished++;
//     }
//   });

//   const dataVisitor = [
//     {
//       text: "Total Visitor",
//       number: dataUserMappings?.length,
//       icon: (
//         <>
//           <div className="bg-blue-200 text-blue-800 p-2 rounded-full">
//             <IoIosPeople />
//           </div>
//         </>
//       ),
//     },
//     {
//       text: "Total Shares",
//       number: dataTableMappings,
//       icon: (
//         <>
//           <div className="bg-blue-200/30 text-blue-400 p-2 rounded-full">
//             <FaBed />
//           </div>
//         </>
//       ),
//     },
//     {
//       text: "Finished Game",
//       number: finished,
//       icon: (
//         <>
//           <div className="bg-orange-100 text-orange-500 p-2 rounded-full">
//             <IoMdWallet />
//           </div>
//         </>
//       ),
//     },
//     {
//       text: "Unfinished Game",
//       number: unfinished,
//       icon: (
//         <>
//           <div className="bg-pink-200 text-pink-900 p-2 rounded-full">
//             <FaAmbulance />
//           </div>
//         </>
//       ),
//     },
//   ];
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-4 w-[90vw] gap-4 m-auto">
//       {dataVisitor?.map((item, idx) => {
//         const { icon, text, number } = item;
//         return (
//           <>
//             <div
//               key={idx}
//               className="flex shadow-sm shadow-slate-300 rounded-lg items-center gap-5 justify-center h-24  bg-white dark:bg-gray-800"
//             >
//               <span>{icon}</span>
//               <div>
//                 <p className="text-xs whitespace-nowrap">{text}</p>
//                 <p className="text-xs">{number}</p>
//               </div>
//             </div>
//           </>
//         );
//       })}
//     </div>
//   );
// };

// export default DataVisitor;
