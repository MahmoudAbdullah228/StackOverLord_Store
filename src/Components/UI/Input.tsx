import type { InputHTMLAttributes } from "react";

// InputHTMLAttributes<HTMLInputElement> => For standard HTML input attributes
interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  type: string;
  name: string;
}

const Input = ({ ...rest }: IProps) => (
  <input
    className="border border-gray-300 py-2 px-3 shadow-sm rounded-sm
      focus:outline-none focus:ring-2 focus:ring-indigo-500"
    {...rest}
  />
);

export default Input;
