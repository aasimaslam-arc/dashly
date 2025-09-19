import DigitalClock from "./DigitalClock";
import Quote from "./Quote";
import Todo from "./Todo";
import Weather from "./Weather";

const Dashboard = () => {
  return (
    <>
      <div className="w-[60%] mx-auto py-10">
        <div className="pb-5">
          <h1 className="text-3xl font-bold text-center pb-8">
            Welcome back, Sarah!
          </h1>
          <div className="bg-[#F0F2F5] rounded-lg flex items-center px-3">
            <img src="/magnifier.svg" alt="" className="inline px-1 " />
            <input
              type="search"
              placeholder="Search"
              className="inline py-3 w-full outline-none px-1"
            />
          </div>

          <h1 className="font-bold text-2xl pt-8">Your daily overview</h1>
        </div>

        <div className="space-y-5">
          <DigitalClock />
          <Todo />
          <Weather />
          <Quote />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
