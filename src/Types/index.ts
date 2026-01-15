import type { ComponentType } from "react";

export type TFilter =
  | "All"
  | "Electronics"
  | "Clothing"
  | "Shoes"
  | "Gaming"
  | "Books"
  | "Home"
  | "Toys"
  | "Sports"
  | "Beauty"
  | "Automotive";

export type WorkLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
};
