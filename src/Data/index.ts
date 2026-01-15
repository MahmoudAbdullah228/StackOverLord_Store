import { v4 as uuid } from "uuid";
import type { IProduct, IFormInput, ISelectBoxOption } from "../Interfaces";
import { type WorkLink, type SocialLink, type TFilter } from "../Types";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";

export const ProductsList: IProduct[] = [
  // Electronics
  {
    id: uuid(),
    title: "Smart Electronics Bundle",
    image: new URL("../assets/Images/electronics.jpg", import.meta.url).href,
    description:
      "Complete electronics bundle featuring the latest smart devices, gadgets, and tech accessories for modern living.",
    colors: [],
    price: "1200000",
    category: {
      id: uuid(),
      name: "Electronics",
      imageURL: new URL("../assets/Images/electronics.jpg", import.meta.url)
        .href,
    },
    createdAt: new Date().toISOString(),
  },
  // Clothing
  {
    id: uuid(),
    title: "Light Pink T-Shirt",
    image: new URL("../assets/Images/t-shirt-light-pink.jpg", import.meta.url)
      .href,
    description:
      "The Light Pink T-Shirt is made from high-quality cotton and is designed for both comfort and style.",
    colors: ["#645cbb", "#1f8a70", "#820000", "#ff0032"],
    price: "25000",
    category: {
      id: uuid(),
      name: "Clothing",
      imageURL: new URL(
        "../assets/Images/t-shirt-light-pink.jpg",
        import.meta.url
      ).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Shoes
  {
    id: uuid(),
    title: "Nike Athletic Shoes",
    image: new URL("../assets/Images/Nike Shoes 7.png", import.meta.url).href,
    description:
      "The Nike Shoes are designed for comfort and style, making them perfect for both athletic and casual wear.",
    colors: ["#3c2a21", "#6c4ab6", "#cb1c8d", "#000000"],
    price: "180000",
    category: {
      id: uuid(),
      name: "Shoes",
      imageURL: new URL("../assets/Images/Nike Shoes 7.png", import.meta.url)
        .href,
    },
    createdAt: new Date().toISOString(),
  },
  // Gaming
  {
    id: uuid(),
    title: "Logitech Gaming Setup",
    image: new URL("../assets/Images/logitech_g.jpg", import.meta.url).href,
    description:
      "The Logitech G is a series of gaming peripherals and accessories designed for gamers, including mice, keyboards, headsets, and more.",
    colors: ["#13005a", "#a31acb", "#ff6e31", "#000000"],
    price: "450000",
    category: {
      id: uuid(),
      name: "Gaming",
      imageURL: new URL("../assets/Images/logitech_g.jpg", import.meta.url)
        .href,
    },
    createdAt: new Date().toISOString(),
  },
  // Books
  {
    id: uuid(),
    title: "Educational Book Collection",
    image: new URL("../assets/Images/books.jpg", import.meta.url).href,
    description:
      "A comprehensive collection of educational and inspirational books covering various topics from technology to personal development.",
    colors: [],
    price: "75000",
    category: {
      id: uuid(),
      name: "Books",
      imageURL: new URL("../assets/Images/books.jpg", import.meta.url).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Home & Kitchen
  {
    id: uuid(),
    title: "Modern Home Essentials",
    image: new URL("../assets/Images/home.jpg", import.meta.url).href,
    description:
      "Essential home and kitchen items designed to make your living space more comfortable and functional.",
    colors: ["#84d2c5", "#a855f7", "#ff6e31", "#1f8a70"],
    price: "320000",
    category: {
      id: uuid(),
      name: "Home",
      imageURL: new URL("../assets/Images/home.jpg", import.meta.url).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Toys
  {
    id: uuid(),
    title: "Fun Toy Collection",
    image: new URL("../assets/Images/toys.jpg", import.meta.url).href,
    description:
      "A delightful collection of toys and games that provide entertainment and educational value for children of all ages.",
    colors: ["#ff6e31", "#a31acb", "#84d2c5", "#ff0032"],
    price: "95000",
    category: {
      id: uuid(),
      name: "Toys",
      imageURL: new URL("../assets/Images/toys.jpg", import.meta.url).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Sports & Outdoors
  {
    id: uuid(),
    title: "Sports & Outdoor Gear",
    image: new URL("../assets/Images/sports.jpg", import.meta.url).href,
    description:
      "High-quality sports and outdoor equipment designed for athletes and outdoor enthusiasts of all levels.",
    colors: ["#2563eb", "#1f8a70", "#ff6e31", "#000000"],
    price: "280000",
    category: {
      id: uuid(),
      name: "Sports",
      imageURL: new URL("../assets/Images/sports.jpg", import.meta.url).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Beauty & Personal Care
  {
    id: uuid(),
    title: "Beauty & Personal Care Kit",
    image: new URL("../assets/Images/beauty.jpg", import.meta.url).href,
    description:
      "Complete beauty and personal care collection featuring premium skincare, makeup, and grooming essentials.",
    colors: ["#a31acb", "#ff0032", "#84d2c5", "#645cbb"],
    price: "150000",
    category: {
      id: uuid(),
      name: "Beauty",
      imageURL: new URL("../assets/Images/beauty.jpg", import.meta.url).href,
    },
    createdAt: new Date().toISOString(),
  },
  // Automotive
  {
    id: uuid(),
    title: "RC Control Sports Car",
    image: new URL("../assets/Images/Control Sports .jpg", import.meta.url)
      .href,
    description:
      "The RC Control Sports Car 1:24 Scale is a high-performance remote-controlled car that offers realistic driving experience and detailed design.",
    colors: ["#a855f7", "#2563eb", "#84d2c5", "#000000"],
    price: "500000",
    category: {
      id: uuid(),
      name: "Automotive",
      imageURL: new URL("../assets/Images/Control Sports .jpg", import.meta.url)
        .href,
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
    imageURL: new URL("../assets/Images/electronics.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Clothing",
    imageURL: new URL(
      "../assets/Images/t-shirt-light-pink.jpg",
      import.meta.url
    ).href,
  },
  {
    id: uuid(),
    name: "Shoes",
    imageURL: new URL("../assets/Images/Nike Shoes 7.png", import.meta.url)
      .href,
  },
  {
    id: uuid(),
    name: "Gaming",
    imageURL: new URL("../assets/Images/logitech_g.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Books",
    imageURL: new URL("../assets/Images/books.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Home",
    imageURL: new URL("../assets/Images/home.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Toys",
    imageURL: new URL("../assets/Images/toys.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Sports",
    imageURL: new URL("../assets/Images/sports.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Beauty",
    imageURL: new URL("../assets/Images/beauty.jpg", import.meta.url).href,
  },
  {
    id: uuid(),
    name: "Automotive",
    imageURL: new URL("../assets/Images/Control Sports .jpg", import.meta.url)
      .href,
  },
];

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

export const filterData: TFilter[] = [
  "All",
  "Electronics",
  "Clothing",
  "Shoes",
  "Gaming",
  "Books",
  "Home",
  "Toys",
  "Sports",
  "Beauty",
  "Automotive",
];