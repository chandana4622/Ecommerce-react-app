import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../common/util/api/axiosinstance";

// Fetchin
export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const res = await api.get("/cart");
  return res.data;
});

// ATC
export const addToCart = createAsyncThunk("cart/addToCart", async (product) => {
  const res = await api.post("/cart", {
    productId: product.id,
    quantity: 1,
    product,
  });
  return res.data;
});

// Delete 
export const deleteCart = createAsyncThunk("cart/deleteCart", async (id) => {
  await api.delete(`/cart/${id}`);
  alert("Item deleted");
  return id;
});

// cart clear
export const clearCart = createAsyncThunk("cart/clearCart", async () => {
  const res = await api.get("/cart");
  console.log(res);
  
  for (const item of res.data) {
    await api.delete(`/cart/${item.id}`);
  }
  alert("Cart cleared");
  return [];
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      // Add
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Delete
      .addCase(deleteCart.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      })

    
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export default cartSlice.reducer;
