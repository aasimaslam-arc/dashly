import { useEffect, useState } from "react";
import Button from "../ui/Button";
import Heading from "../ui/Mini-Heading";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
  }, []);

  return (
    <>
      <div className="flex gap-4">
        <div className="w-[50%]">
          <img src="/clock.png" alt="" />
        </div>
        <div className="flex w-[50%] justify-between">
          <div>
            <Heading heading="Time" />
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

export default DigitalClock;
