import type { IProduct } from "../../Interfaces";
import { ellipsisPrice, ellipsisTxt } from "../../Utils/functions";
import CircleColor from "../CircleColor";
import Image from "../Image";
import Button from "../UI/Button";
import { Trash, Pencil } from "lucide-react";

interface IProps {
  product: IProduct;
  setProductToEditOrRemove: (product: IProduct) => void;
  openEditModal: () => void;
  openRemoveModal: () => void;
  productToEditOrRemoveIndex: number;
  setProductToEditOrRemoveIndex: (index: number) => void;
}

const Product = ({
  product,
  setProductToEditOrRemove,
  openEditModal,
  openRemoveModal,
  productToEditOrRemoveIndex,
  setProductToEditOrRemoveIndex,
}: IProps) => {
  const { title, description, image, price, colors, category } = product;

  //? RENDERS :
  const renderProductColors = colors.map((color) => (
    <CircleColor key={color} color={color} />
  ));

  //? HANDLERS :
  const onEditHandler = (): void => {
    setProductToEditOrRemove(product);
    setProductToEditOrRemoveIndex(productToEditOrRemoveIndex);
    openEditModal();
  };

  const onRemoveProductHandler = (): void => {
    setProductToEditOrRemove(product);
    setProductToEditOrRemoveIndex(productToEditOrRemoveIndex);
    openRemoveModal();
  };

  return (
    <>
      <div
        className="max-w-sm md:max-w-lg mx-auto md:mx-0 border p-3
        border-gray-300 rounded-md md:p-4 flex flex-col gap-2 md:gap-4"
      >
        <Image
          src={image}
          alt={title}
          className="rounded-md object-contain md:object-cover md:h-full"
        />
        <h3 className="text-md md:text-lg font-bold">{title}</h3>
        <p className="text-gray-500 text-sm leading-snug">
          {ellipsisTxt(description, 60)}
        </p>

        <div className="details flex flex-col gap-2 md:gap-4 mt-auto">
          <div className="colors flex space-x-2">
            {colors.length ? (
              renderProductColors
            ) : (
              <p className="text-gray-400 text-xs italic">
                Not available colors
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="price text-indigo-700 font-bold text-lg">
              ${ellipsisPrice(price)}
            </span>
            <div className="category flex items-center gap-2">
              <span className="text-md">{category.name}</span>
              <Image
                src={category.imageURL}
                alt={category.name}
                className="w-10 h-10 rounded-full object-cover cursor-pointer"
              />
            </div>
          </div>

          <div className="buttons flex justify-between space-x-3">
            <Button
              className="bg-indigo-700 hover:bg-indigo-800 focus:ring-indigo-500"
              onClick={onEditHandler}
            >
              <Pencil className="inline mr-2 w-5 h-5" /> EDIT
            </Button>
            <Button
              className="bg-red-700 hover:bg-red-800 focus:ring-red-500"
              onClick={onRemoveProductHandler}
            >
              <Trash className="inline mr-2 w-5 h-5" /> REMOVE
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
