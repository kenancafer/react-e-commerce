import { FaStar } from "react-icons/fa";

const ProgresBar = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 flex items-center mx-5 lg:mx-0 ">
        {/* Sol taraf */}
        <div className="grid text-center flex-col lg:justify-start space-y-2">
          <span className="font-normal text-4xl">4.8</span>
          <span>
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, index) => (
                <FaStar size={20} key={index} className="text-yellow-400" />
              ))}
            </div>
          </span>
          <span className="font-normal text-xl tracking-widest">
            108668 YORUM
          </span>
        </div>
        {/* Sağ taraf */}
        <div className="space-y-2 grid flex-col justify-center lg:justify-end">
          <div className="flex items-center gap-2 ">
            <div className=" w-[300px] bg-gray-200  h-4 ">
              <div className="bg-blue-800 w-[200px] h-4"></div>
            </div>
            <div className="text-sm font-semibold">(9284)</div>
          </div>
          <div className="flex items-center gap-2">
            <div className=" w-[300px] bg-gray-200  h-4 ">
              <div className="bg-blue-800 h-4 w-[50px]"></div>
            </div>
            <span className="text-sm font-semibold">(1416)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className=" w-[300px] bg-gray-200  h-4 ">
              <div className="bg-blue-800 h-4 w-[15px]"></div>
            </div>
            <span className="text-sm font-semibold">(226)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className=" w-[300px] bg-gray-200  h-4 ">
              <div className="bg-blue-800 h-4 w-[10px] "></div>
            </div>
            <span className="text-sm font-semibold">(11)</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProgresBar;
