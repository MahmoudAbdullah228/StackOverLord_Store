import type { HTMLAttributes } from "react";

interface IProps extends HTMLAttributes<HTMLSpanElement> {
  color: string;
  className?: string;
}

const CircleColor = ({ color, className, ...rest }: IProps) => {
  return (
    <span
      className={`w-5 h-5 rounded-full ${className}`}
      style={{ backgroundColor: color }}
      {...rest}
    ></span>
  );
};

export default CircleColor;
