import type { ImgHTMLAttributes } from "react";

interface IProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

const Image = ({ src, alt, className, ...rest }: IProps) => {
  return <img src={src} alt={alt} className={className} {...rest} />;
};

export default Image;
