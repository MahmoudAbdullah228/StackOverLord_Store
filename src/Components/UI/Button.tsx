import type { ButtonHTMLAttributes, ReactNode } from "react";

/*
  Button component for reusable button UI: 
  -- ButtonHTMLAttributes<HTMLButtonElement> => all standard button attributes
  -- ...rest => all other props passed to the button
  -- ReactNode => children prop for button content
*/

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  width?: "w-full" | "w-fit";
}

const Button = ({ className, children, width = "w-full", ...rest }: IProps) => {
  return (
    <button
      className={`${className} ${width} flex justify-center items-center py-2 px-3  rounded-4xl
        text-white font-bold cursor-pointer focus:outline-none focus:ring-2`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
