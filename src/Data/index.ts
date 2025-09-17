import { v4 as uuid } from "uuid";
import type { IProduct, IFormInput, ISelectBoxOption } from "../Interfaces";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import type { ComponentType } from "react";

export const ProductsList: IProduct[] = [
  // Electronics
  {
    id: uuid(),
    title: "Smart Electronics Bundle",
    image: "../../public/Images/electronics.jpg",
    description:
      "Complete electronics bundle featuring the latest smart devices, gadgets, and tech accessories for modern living.",
    colors: [],
    price: "1200000",
    category: {
      id: uuid(),
      name: "Electronics",
      imageURL: "../../public/Images/electronics.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Clothing
  {
    id: uuid(),
    title: "Light Pink T-Shirt",
    image: "../../public/Images/t-shirt-light-pink.jpg",
    description:
      "The Light Pink T-Shirt is made from high-quality cotton and is designed for both comfort and style.",
    colors: ["#645cbb", "#1f8a70", "#820000", "#ff0032"],
    price: "25000",
    category: {
      id: uuid(),
      name: "Clothing",
      imageURL: "../../public/Images/t-shirt-light-pink.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Shoes
  {
    id: uuid(),
    title: "Nike Athletic Shoes",
    image: "../../public/Images/Nike Shoes 7.PNG",
    description:
      "The Nike Shoes are designed for comfort and style, making them perfect for both athletic and casual wear.",
    colors: ["#3c2a21", "#6c4ab6", "#cb1c8d", "#000000"],
    price: "180000",
    category: {
      id: uuid(),
      name: "Shoes",
      imageURL: "../../public/Images/Nike Shoes 7.PNG",
    },
    createdAt: new Date().toISOString(),
  },
  // Gaming
  {
    id: uuid(),
    title: "Logitech Gaming Setup",
    image: "../../public/Images/logitech_g.jpg",
    description:
      "The Logitech G is a series of gaming peripherals and accessories designed for gamers, including mice, keyboards, headsets, and more.",
    colors: ["#13005a", "#a31acb", "#ff6e31", "#000000"],
    price: "450000",
    category: {
      id: uuid(),
      name: "Gaming",
      imageURL: "../../public/Images/logitech_g.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Books
  {
    id: uuid(),
    title: "Educational Book Collection",
    image: "../../public/Images/books.jpg",
    description:
      "A comprehensive collection of educational and inspirational books covering various topics from technology to personal development.",
    colors: [],
    price: "75000",
    category: {
      id: uuid(),
      name: "Books",
      imageURL: "../../public/Images/books.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Home & Kitchen
  {
    id: uuid(),
    title: "Modern Home Essentials",
    image: "../../public/Images/home.jpg",
    description:
      "Essential home and kitchen items designed to make your living space more comfortable and functional.",
    colors: ["#84d2c5", "#a855f7", "#ff6e31", "#1f8a70"],
    price: "320000",
    category: {
      id: uuid(),
      name: "Home",
      imageURL: "../../public/Images/home.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Toys
  {
    id: uuid(),
    title: "Fun Toy Collection",
    image: "../../public/Images/toys.jpg",
    description:
      "A delightful collection of toys and games that provide entertainment and educational value for children of all ages.",
    colors: ["#ff6e31", "#a31acb", "#84d2c5", "#ff0032"],
    price: "95000",
    category: {
      id: uuid(),
      name: "Toys",
      imageURL: "../../public/Images/toys.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Sports & Outdoors
  {
    id: uuid(),
    title: "Sports & Outdoor Gear",
    image: "../../public/Images/sports.jpg",
    description:
      "High-quality sports and outdoor equipment designed for athletes and outdoor enthusiasts of all levels.",
    colors: ["#2563eb", "#1f8a70", "#ff6e31", "#000000"],
    price: "280000",
    category: {
      id: uuid(),
      name: "Sports",
      imageURL: "../../public/Images/sports.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Beauty & Personal Care
  {
    id: uuid(),
    title: "Beauty & Personal Care Kit",
    image: "../../public/Images/beauty.jpg",
    description:
      "Complete beauty and personal care collection featuring premium skincare, makeup, and grooming essentials.",
    colors: ["#a31acb", "#ff0032", "#84d2c5", "#645cbb"],
    price: "150000",
    category: {
      id: uuid(),
      name: "Beauty",
      imageURL: "../../public/Images/beauty.jpg",
    },
    createdAt: new Date().toISOString(),
  },
  // Automotive
  {
    id: uuid(),
    title: "RC Control Sports Car",
    image: "../../public/Images/Control Sports .jpg",
    description:
      "The RC Control Sports Car 1:24 Scale is a high-performance remote-controlled car that offers realistic driving experience and detailed design.",
    colors: ["#a855f7", "#2563eb", "#84d2c5", "#000000"],
    price: "500000",
    category: {
      id: uuid(),
      name: "Automotive",
      imageURL: "../../public/Images/Control Sports .jpg",
    },
    createdAt: new Date().toISOString(),
  },
];

export const formInputsList: IFormInput[] = [
  {
    id: "title",
    name: "title",
    label: "Title",
    type: "text",
  },
  {
    id: "description",
    name: "description",
    label: "Product description",
    type: "text",
  },
  {
    id: "image",
    name: "image",
    label: "Product image URL",
    type: "text",
  },
  {
    id: "price",
    name: "price",
    label: "Product price",
    type: "text",
  },
];

export const Colors: string[] = [
  "#a855f7",
  "#2563eb",
  "#84d2c5",
  "#13005a",
  "#a31acb",
  "#ff6e31",
  "#3c2a21",
  "#6c4ab6",
  "#cb1c8d",
  "#000000",
  "#645cbb",
  "#1f8a70",
  "#820000",
  "#ff0032",
];

export const SelectCategoryOptions: ISelectBoxOption[] = [
  {
    id: uuid(),
    name: "Electronics",
    imageURL: "../../public/Images/electronics.jpg",
  },
  {
    id: uuid(),
    name: "Clothing",
    imageURL: "../../public/Images/t-shirt-light-pink.jpg",
  },
  {
    id: uuid(),
    name: "Shoes",
    imageURL: "../../public/Images/Nike Shoes 7.PNG",
  },
  {
    id: uuid(),
    name: "Gaming",
    imageURL: "../../public/Images/logitech_g.jpg",
  },
  { id: uuid(), name: "Books", imageURL: "../../public/Images/books.jpg" },
  {
    id: uuid(),
    name: "Home",
    imageURL: "../../public/Images/home.jpg",
  },
  { id: uuid(), name: "Toys", imageURL: "../../public/Images/toys.jpg" },
  {
    id: uuid(),
    name: "Sports",
    imageURL: "../../public/Images/sports.jpg",
  },
  {
    id: uuid(),
    name: "Beauty",
    imageURL: "../../public/Images/beauty.jpg",
  },
  {
    id: uuid(),
    name: "Automotive",
    imageURL: "../../public/Images/Control Sports .jpg",
  },
];

export type WorkLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
};

export const WORK_LINKS: WorkLink[] = [
  { label: "GitHub", href: "https://github.com/MahmoudAbdullah228" },
  { label: "Portfolio", href: "#" },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1MOPI5kgfgFeK6BDKwsFGEiaGk5rfIsdU/view?usp=sharing",
  },
  { label: "E-mail", href: "mailto:mahmoudabdullah2284@gmail.com" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", href: "https://x.com/mahmoud_2284", Icon: IconBrandX },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eng____2mab/",
    Icon: IconBrandInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/eng.mahmoud.m.abdullah",
    Icon: IconBrandFacebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eng-mahmoud-m-abdullah-a04792295/",
    Icon: IconBrandLinkedin,
  },
];
