import Button from "../ui/Button";
import Heading from "../ui/Mini-Heading";

const Weather = () => {
  return (
    <>
      <div className="flex gap-4">
        <div className="w-[50%]">
          <img src="/weather.png" alt="" />
        </div>
        <div className="flex w-[50%] justify-between">
          <div>
            <Heading heading="Weather in Isb" />
            <p className="text-gray-600 pt-1">Date</p>
          </div>
          <div className="ml-auto pt-8">
            <Button text="Toggle 12/24 Hour" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Weather;
