import api from "./api"; // Assuming you have a configured axios instance here

export const getProducts = async () => {
  const response = await api.get("/products/");
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post("/products/", productData);
  return response.data;
};

export const updateProduct = async (productId, productData) => {
  const response = await api.patch(`/products/${productId}/`, productData);
  return response.data;
};

export const deleteProduct = async (productId) => {
  const response = await api.delete(`/products/${productId}/`);
  return response.data;
};

// Your existing update stock function
export const updateProductStock = async (productId, newQuantity) => {
  const response = await api.patch(`/products/${productId}/`, {
    stock_quantity: newQuantity,
  });
  return response.data;
};