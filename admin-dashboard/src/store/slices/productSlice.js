import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addNewProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../../Api/productApi';

const getAllProductsAction = createAsyncThunk('product/getAllProductsAction', async (id, thunkAPI) => {
  let { rejectWithValue } = thunkAPI;
  //dispatch (product/getAllProductsAction---pending)
  try {
    //dispatch (product/getAllProductsAction---fulfilled)
    let response = await getAllProducts();
    return response.data;
  } catch (error) {
    //dispatch (product/getAllProductsAction---rejected)
    console.log(error);
    return rejectWithValue(error);
  }
});

const getProductsByIdAction = createAsyncThunk('', async (id, thunkAPI) => {
  let { rejectWithValue } = thunkAPI;
  try {
    let response = await getProductById(id);
    console.log(response);
    return response.data;
  } catch (error) {
    return rejectWithValue(error);
  }
});

const addNewProductAction = createAsyncThunk('product/addNewProductAction', async (product, thunkAPI) => {
  let { rejectWithValue } = thunkAPI;
  try {
    console.log(product);
    let response = await addNewProduct(product);
    console.log(response);
    return response.data;
  } catch (error) {
    return rejectWithValue(error);
  }
});

const deleteProductAction = createAsyncThunk('product/deleteProductAction', async (id, thunkAPI) => {
  let { rejectWithValue } = thunkAPI;
  try {
    let response = await deleteProduct(id);
    return response.data;
  } catch (error) {
    return rejectWithValue(error);
  }
});

const updateProductAction = createAsyncThunk(
  'product/updateProductAction',
  async ({ id, productForm: product }, thunkAPI) => {
    let { rejectWithValue } = thunkAPI;
    try {
      let response = await updateProduct(id, product);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [],
    error: null,
    isLoading: false,
    product: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllProductsAction.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getAllProductsAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.products = action.payload;
    });
    builder.addCase(getAllProductsAction.rejected, (state, action) => {
      state.isLoading = false;
      console.log(action);
      state.error = action.payload.message;
    });
    builder.addCase(getProductsByIdAction.pending, (state, action) => {
      console.log(action);
      state.isLoading = true;
    });
    builder.addCase(getProductsByIdAction.fulfilled, (state, action) => {
      state.isLoading = false;
      console.log(action);
      state.product = action.payload;
    });
    builder.addCase(getProductsByIdAction.rejected, (state, action) => {
      state.isLoading = false;
      console.log(action);
      state.error = action.payload.message;
    });
    builder.addCase(addNewProductAction.pending, (state, action) => {
      console.log(action);
      state.isLoading = true;
    });
    builder.addCase(addNewProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      console.log(action);
      state.products = [...state.products, action.payload];
    });
    builder.addCase(addNewProductAction.rejected, (state, action) => {
      state.isLoading = false;
      console.log(action);
      state.error = action.payload.message;
    });
    builder.addCase(deleteProductAction.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(deleteProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.products = state.products.filter((product) => product.id !== action.payload.id);
    });
    builder.addCase(deleteProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload.message;
    });
    builder.addCase(updateProductAction.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(updateProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;

      state.products = state.products.map((product) => (product.id === action.payload.id ? action.payload : product));
    });
    builder.addCase(updateProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload.message;
    });
  },
});

export { getAllProductsAction, getProductsByIdAction, addNewProductAction, deleteProductAction, updateProductAction };
export const productReducer = productSlice.reducer;
