type ButtonProps = {
  text: string;
};

const Button = ({ text }: ButtonProps) => {
  return (
    <>
      <button className="bg-green-300 rounded-lg py-0.5 px-4">{text}</button>
    </>
  );
};

export default Button;
