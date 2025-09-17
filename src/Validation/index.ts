interface formValidationProps {
  title: string;
  image: string;
  description: string;
  price: string;
}

/**
 * Form validation for product submission
 *
 * @param product - The product object containing form data
 * @returns An object containing validation errors, if any
 */
export const formValidation = (product: formValidationProps) => {
  const errors: formValidationProps = {
    title: "",
    description: "",
    image: "",
    price: "",
  };

  const validURL = /^(ftp|http|https):\/\/[^ "]+$/.test(product.image); // Return Boolean

  if (product.title.trim().length < 10 || product.title.trim().length > 80)
    errors.title = "The title Must be between 10 and 80 Char";
  if (
    product.description.trim().length < 10 ||
    product.description.trim().length > 900
  )
    errors.description = "The description Must be between 10 and 900 Char";
  if (
    !product.price.trim() ||
    isNaN(Number(product.price)) ||
    +product.price <= 0
  )
    errors.price = "The Price is NOT valid";
  if (!product.image.trim() || !validURL)
    errors.image = "Valid image URL is Required";

  return errors;
};
