
export const validateName = (name) => {
  if (!name || name.trim() === "") return "Product name is required.";
   return "";
};

export const validateCategory = (category) => {
      if (category === "" || category === null) return "category is required.";
 return "";
}
export const validatePrice = (price) => {
  if (price === "" || price === null) return "Price is required.";
  if (isNaN(price)) return "Price must be a number.";
  return "";
};



export const validateProductForm = (product) => {
const errors = {};
  errors.name = validateName(product.name);
  errors.price = validatePrice(product.price);
  errors.category = validateCategory(product.category); 


 Object.keys(errors || {}).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });

  
};
