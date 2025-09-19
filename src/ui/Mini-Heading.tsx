type HeadingProps = {
  heading: string;
};

const Heading = ({ heading }: HeadingProps) => {
  return <p className="text-lg font-bold">{heading}</p>;
};

export default Heading;
