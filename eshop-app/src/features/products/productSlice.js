import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { api } from "../../common/util/api/axiosinstance";

export const fetchProducts=createAsyncThunk("products/fetchProducts", async()=>{
     const response= await api.get("/products");
     return response.data;
})

export const addProducts=createAsyncThunk("/products/add", async(newProduct)=>{
    const response= await api.post("/products",newProduct);
    return response.data;
})

const productSlice = createSlice({
    name: "products",
    initialState:{
        products:[],
        loading:false,
        error:null,
        searchInput:""},
    reducers:{
        setsearchInput:(state,action)=>{
            state.searchInput = action.payload;
        }
    },
    extraReducers:(builder)=>{ 
        builder
        .addCase(fetchProducts.pending, (state)=>{
            state.loading=true;

        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.products=action.payload
            state.loading=false;
        })
        .addCase(fetchProducts.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
        .addCase(addProducts.pending,(state)=>{
            state.loading=true;
        })
        .addCase(addProducts.fulfilled,(state,action)=>{
            state.products.push(action.payload)
            state.loading=false;
        })
        .addCase(addProducts.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
    }
}) 

export const {setsearchInput}= productSlice.actions;
export default productSlice.reducer;