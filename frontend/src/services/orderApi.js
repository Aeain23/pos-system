// import axios from "axios";

// const API_URL = "http://127.0.0.1:8000/api/v1/orders/";

// export const getOrders = async () => {
//   const response = await axios.get(API_URL);
//   return response.data;
// };

// export const createOrder = async ({
//   cart,
//   paymentMethod = "cash",
//   discount = 0,
// }) => {
//   try {
//     const payload = {
//       payment_method: paymentMethod,
//       discount: Number(discount),
//       items: cart.map((item) => ({
//         product: item.id, // Ensure whether backend expects 'product' or 'product_id'
//         quantity: Number(item.quantity),
//         price: Number(item.price || 0), // Include unit price if backend requires it
//       })),
//     };

//     const response = await axios.post(API_URL, payload);
//     return response.data;
//   } catch (error) {
//     // Print exact backend exception message to browser console
//     if (error.response) {
//       console.error("BACKEND ERROR RESPONSE:", error.response.data);
//     }
//     throw error;
//   }
// };
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/v1/orders/";

export const getOrders = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createOrder = async ({
  cart,
  paymentMethod = "cash",
  discount = 0,
}) => {
  const payload = {
    payment_method: paymentMethod,
    discount,
    items: cart.map((item) => ({
      product: item.id,
      quantity: item.quantity,
    })),
  };

  const response = await axios.post(API_URL, payload);
  return response.data;
};