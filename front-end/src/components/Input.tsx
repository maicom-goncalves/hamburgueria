type InputType = {
  title: string;
  type?: string;
};

const Input = ({ title, type }: InputType) => {
  return (
    <input
      type={type}
      placeholder={title}
      className="w-[350px] rounded-b-md bg-white px-2 placeholder-[#32343e] py-2 text-sm text-[#32343e] outline-none"
    />
  );
};

export default Input;  