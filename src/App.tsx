import { useState, type ChangeEvent, type FormEvent } from "react";
import { v4 as uuid } from "uuid";
import Landing from "./Components/Landing";
import Product from "./Components/ProductCard";
import Modal from "./Components/UI/Modal";
import Button from "./Components/UI/Button";
import Input from "./Components/UI/Input";
import ErrorMessage from "./Components/UI/ErrorMessage";
import { Colors, filterData, formInputsList, ProductsList } from "./Data";
import type { IProduct, ISelectBoxOption } from "./Interfaces";
import { type TFilter } from "./Types";
import { formValidation } from "./Validation";
import CircleColor from "./Components/CircleColor";
import SelectBox from "./Components/UI/SelectBox";
import toast, { Toaster } from "react-hot-toast";
import Footer from "./Components/Footer";

function App() {
  //? VARIABLES :
  const defaultProduct: IProduct = {
    id: "",
    title: "",
    description: "",
    image: "",
    price: "",
    colors: [""],
    category: {
      id: "",
      name: "All",
      imageURL: "",
    },
    createdAt: "",
  };

  const defaultError = {
    title: "",
    description: "",
    image: "",
    price: "",
  };

  //? STATES :
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [isOpenRemoveModal, setIsOpenRemoveModal] = useState(false);
  const [product, setProduct] = useState<IProduct>(defaultProduct);
  const [submitColor, setSubmitColor] = useState("indigo");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(defaultError);
  const [tempColors, setTempColors] = useState<string[]>([]);
  const [Products, setProducts] = useState<IProduct[]>(ProductsList);
  const [selectedCategory, setSelectedCategory] =
    useState<ISelectBoxOption | null>(null);
  const [productToEditOrRemove, setProductToEditOrRemove] =
    useState<IProduct>(defaultProduct);
  const [productToEditOrRemoveIndex, setProductToEditOrRemoveIndex] =
    useState<number>(0);
  const [filter, setFilter] = useState<TFilter>("All");

  //? Controls functions
  const closeModal = () => setIsOpen(false);
  const openModal = () => setIsOpen(true);
  const closeEditModal = () => setIsOpenEditModal(false);
  const openEditModal = () => setIsOpenEditModal(true);
  const openRemoveModal = () => setIsOpenRemoveModal(true);
  const closeRemoveModal = () => setIsOpenRemoveModal(false);

  //? HANDLERS
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });
    // To delete an error
    setError({
      ...error,
      [name]: "",
    });
  };

  const onChangeProductToEditHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setProductToEditOrRemove({
      ...productToEditOrRemove,
      [name]: value,
    });
    // To delete an error
    setError({
      ...error,
      [name]: "",
    });
  };

  const submitHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    const { title, image, description, price } = product;
    const errors = formValidation({
      title,
      image,
      description,
      price,
    });

    //* Check if any property has a value of "" && Check if all properties have value of ""
    const hasErrors = Object.values(errors).some((error) => error !== "");
    if (
      hasErrors ||
      !product.category.name ||
      product.category.name === "All"
    ) {
      setError(errors);
      setSubmitColor("red");
      return;
    }

    setProducts((prev) => [
      {
        ...product,
        id: uuid(),
        colors: tempColors,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    cancelHandler();

    toast(`Product ${product.title} is CREATED.`, {
      icon: "✅",
      position: "bottom-right",
      style: {
        width: "fit-content",
        minWidth: "unset",
        maxWidth: "unset",
        backgroundColor: "#fff",
        borderRadius: "8px",
        color: "#4338ca",
        fontWeight: "bold",
        padding: "10px 18px",
        border: "2px solid #4338ca",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      },
    });
  };

  const submitEditHandler = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    const { title, image, description, price } = productToEditOrRemove;
    const errors = formValidation({
      title,
      image,
      description,
      price,
    });

    //* Check if any property has a value of "" && Check if all properties have value of ""
    const hasErrors = Object.values(errors).some((error) => error !== "");
    if (
      hasErrors ||
      !productToEditOrRemove.category.name ||
      productToEditOrRemove.category.name === "All"
    ) {
      setError(errors);
      setSubmitColor("red");
      return;
    }

    const updatedProducts = [...Products];
    updatedProducts[productToEditOrRemoveIndex] = {
      ...productToEditOrRemove,
      colors: tempColors.concat(productToEditOrRemove.colors),
    };
    setProducts(updatedProducts);

    cancelEditHandler();

    toast(`Product ${productToEditOrRemove.title} is UPDATED.`, {
      icon: "✏️",
      position: "bottom-right",
      style: {
        width: "fit-content",
        minWidth: "unset",
        maxWidth: "unset",
        backgroundColor: "#fff",
        borderRadius: "8px",
        color: "#4338ca",
        fontWeight: "bold",
        padding: "10px 18px",
        border: "2px solid #4338ca",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      },
    });
  };

  const cancelHandler = () => {
    setProduct(defaultProduct);
    setError(defaultError);
    setTempColors([]);
    setSubmitColor("indigo");
    setIsSubmitted(false);
    setSelectedCategory(null);
    closeModal();
  };

  const cancelEditHandler = () => {
    setProductToEditOrRemove(defaultProduct);
    setError(defaultError);
    setTempColors([]);
    setSubmitColor("indigo");
    setIsSubmitted(false);
    closeEditModal();
  };

  const onClickColorHandler = (color: string) => {
    if (!tempColors.includes(color)) {
      setTempColors((prev) => [...prev, color]);
    } else {
      setTempColors((prev) => prev.filter((item) => item !== color));
    }
  };

  const onClickColorEditHandler = (color: string) => {
    if (!tempColors.concat(productToEditOrRemove.colors).includes(color)) {
      setTempColors((prev) => [...prev, color]);
    } else {
      if (tempColors.includes(color)) {
        setTempColors((prev) => prev.filter((item) => item !== color));
      } else {
        setProductToEditOrRemove((prev) => ({
          ...prev,
          colors: prev.colors.filter((item) => item !== color),
        }));
      }
    }
  };

  const categorySelectHandler = (option: ISelectBoxOption | null) => {
    if (!option) return;
    setSelectedCategory(option);
    setProduct({
      ...product,
      category: option,
    });
  };

  const editCategorySelectHandler = (option: ISelectBoxOption | null) => {
    if (!option) return;
    setProductToEditOrRemove({
      ...productToEditOrRemove,
      category: option,
    });
  };

  const removeProductHandler = () => {
    const updatedProducts = Products.filter(
      (product) => product.id !== productToEditOrRemove.id
    );
    setProducts(updatedProducts);
    closeRemoveModal();
    toast(`Product ${productToEditOrRemove.title} is DELETED.`, {
      icon: "🗑️",
      position: "bottom-right",
      style: {
        width: "fit-content",
        minWidth: "unset",
        maxWidth: "unset",
        backgroundColor: "#ffff",
        borderRadius: "8px",
        color: "#4338ca",
        fontWeight: "bold",
        padding: "10px 18px",
        border: "2px solid #4338ca",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      },
    });
  };

  //?  RENDERS :
  const filteredProducts = Products.filter((product) => {
    if (filter === "All") return true;
    const match = product.category.name === filter;
    return match;
  });

  const renderProductsList = filteredProducts.map((product, index) => (
    <Product
      key={product.id}
      product={product}
      productToEditOrRemoveIndex={index}
      openEditModal={openEditModal}
      openRemoveModal={openRemoveModal}
      setProductToEditOrRemove={setProductToEditOrRemove}
      setProductToEditOrRemoveIndex={setProductToEditOrRemoveIndex}
    />
  ));

  const renderFormInputList = formInputsList.map((input) => (
    <div className="input flex flex-col" key={input.id}>
      <label htmlFor={input.id} className="font-medium">
        {input.label}
      </label>
      <Input
        id={input.id}
        type={input.type}
        name={input.name}
        value={product[input.name]}
        onChange={onChangeHandler}
      />
      <ErrorMessage message={error[input.name]} />
    </div>
  ));

  const renderFormInputListProductToEdit = formInputsList.map((input) => (
    <div className="input flex flex-col" key={input.id}>
      <label htmlFor={input.id} className="font-medium">
        {input.label}
      </label>
      <Input
        id={input.id}
        type={input.type}
        name={input.name}
        value={productToEditOrRemove[input.name]}
        onChange={onChangeProductToEditHandler}
      />
      <ErrorMessage message={error[input.name]} />
    </div>
  ));

  const renderProductColors = Colors.map((color) => (
    <CircleColor
      key={color}
      className={"cursor-pointer"}
      color={color}
      onClick={() => onClickColorHandler(color)}
    />
  ));

  const renderProductToEditColors = Colors.map((color) => (
    <CircleColor
      key={color}
      className={"cursor-pointer"}
      color={color}
      onClick={() => onClickColorEditHandler(color)}
    />
  ));

  const renderTempColors = tempColors.map((color) => (
    <span
      key={color}
      className={"rounded px-1 text-sm text-white h-fit"}
      style={{ backgroundColor: color }}
    >
      {color}
    </span>
  ));

  const renderEditColors = tempColors
    .concat(productToEditOrRemove.colors)
    .map((color) => (
      <span
        key={color}
        className={"rounded px-1 text-sm text-white h-fit"}
        style={{ backgroundColor: color }}
      >
        {color}
      </span>
    ));

  const renderFilter = filterData.map((item: TFilter) => (
    <option key={item} value={item}>
      {item}
    </option>
  ));

  return (
    <main className="mt-6">
      {/* Landing Section */}
      <Landing ProductsID="#products" />

      {/* Add Product */}
      <div
        id="products"
        className="container add flex flex-wrap gap-2 items-center sm:justify-between justify-center mb-4"
      >
        <h3 className="text-xl md:text-4xl font-bold">
          Your <span className="text-indigo-700">Products</span>
        </h3>
        <div className="flex gap-5">
          <select
            name="filter"
            id="filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value as TFilter)}
            className="appearance-none relative flex justify-center items-center py-2 px-3  rounded-4xl
              text-white font-bold cursor-pointer focus:outline-none focus:ring-2 bg-indigo-700 hover:bg-indigo-800 focus:ring-indigo-500"
          >
            {renderFilter}
          </select>
          <Button
            className="bg-indigo-700 hover:bg-indigo-800 focus:ring-indigo-500"
            width="w-fit"
            onClick={openModal}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Products Section */}
      <div className="container products grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4">
        {renderProductsList}
      </div>

      {/* Modal Section */}
      {/* Add Product */}
      <Modal title="Product Details" isOpen={isOpen} closeModal={closeModal}>
        <form className="space-y-4" onSubmit={submitHandler}>
          {renderFormInputList}

          <div className="SelectBox flex flex-col">
            <SelectBox
              onSelectionChange={categorySelectHandler}
              selectedCategory={selectedCategory}
            />

            {(!product.category.name || product.category.name === "All") &&
            isSubmitted ? (
              <span className="block text-red-700 text-xs font-semibold">
                You MUST choose a category
              </span>
            ) : null}
          </div>

          <div className="colors flex flex-col">
            <div className="flex flex-wrap space-x-2 space-y-1">
              {renderProductColors}
            </div>

            <div className="flex flex-wrap space-x-1 space-y-1">
              {renderTempColors}
            </div>
          </div>

          <div className="buttons flex space-x-4">
            <Button
              className={`bg-${submitColor}-700 hover:bg-${submitColor}-800 focus:ring-${submitColor}-500`}
            >
              Submit
            </Button>
            <Button
              type="button"
              className="bg-gray-400 hover:bg-gray-500 focus:ring-gray-500"
              onClick={cancelHandler}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Product */}
      <Modal
        title="Edit Product"
        isOpen={isOpenEditModal}
        closeModal={closeEditModal}
      >
        <form className="space-y-4" onSubmit={submitEditHandler}>
          {renderFormInputListProductToEdit}

          <div className="SelectBox flex flex-col">
            <SelectBox
              onSelectionChange={editCategorySelectHandler}
              selectedCategory={productToEditOrRemove.category}
            />

            {(!productToEditOrRemove.category.name ||
              productToEditOrRemove.category.name === "All") &&
            isSubmitted ? (
              <span className="block text-red-700 text-xs font-semibold">
                You MUST choose a category
              </span>
            ) : null}
          </div>

          <div className="colors flex flex-col">
            <div className="flex flex-wrap space-x-2 space-y-1">
              {renderProductToEditColors}
            </div>

            <div className="flex flex-wrap space-x-1 space-y-1">
              {renderEditColors}
            </div>
          </div>

          <div className="buttons flex space-x-4">
            <Button
              className={`bg-${submitColor}-700 hover:bg-${submitColor}-800 focus:ring-${submitColor}-500`}
            >
              Submit
            </Button>
            <Button
              type="button"
              className="bg-gray-400 hover:bg-gray-500 focus:ring-gray-500"
              onClick={cancelEditHandler}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Remove Product */}
      <Modal
        title="Are you sure you want to remove this product from the store?"
        isOpen={isOpenRemoveModal}
        closeModal={closeRemoveModal}
      >
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            This action cannot be undone. The product will be permanently
            deleted from the store.
          </p>
        </div>
        <div className="buttons flex space-x-4">
          <Button
            type="button"
            className={`bg-red-700 hover:bg-red-800 focus:ring-red-500`}
            onClick={removeProductHandler}
          >
            Yes, Remove
          </Button>
          <Button
            type="button"
            className="bg-gray-400 hover:bg-gray-500 focus:ring-gray-500"
            onClick={closeRemoveModal}
          >
            Cancel
          </Button>
        </div>
      </Modal>

      <Toaster />
      <Footer />
    </main>
  );
}

export default App;
