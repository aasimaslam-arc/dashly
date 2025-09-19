import Button from "../ui/Button";
import Heading from "../ui/Mini-Heading";

const Todo = () => {
  return (
    <>
      <div className="flex gap-4">
        <div className="w-[50%]">
          <img src="/todo.png" alt="" />
        </div>
        <div className="flex w-[50%] justify-between">
          <div>
            <Heading heading="To Do List" />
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

export default Todo;
