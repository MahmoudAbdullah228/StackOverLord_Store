export interface IProduct {
  id: string;
  title: string;
  image: string;
  description: string;
  colors: string[];
  price: string;
  category: {
    id: string;
    name: string;
    imageURL: string;
  };
  createdAt: string;
}

export interface IFormInput {
  id: string;
  name: "title" | "description" | "image" | "price";
  label: string;
  type: string;
}

export interface ISelectBoxOption {
  id: string;
  name: string;
  imageURL: string;
}
