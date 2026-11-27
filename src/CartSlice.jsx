import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;
      const existing = state.items.find(item => item.name === name);
      if (existing) {
        existing.quantity++;          // déjà dans le panier → +1
      } else {
        state.items.push({ name, image, cost, quantity: 1 });  // nouveau
      }
    },
    removeItem: (state, action) => {
      // payload = le nom de la plante à retirer
      state.items = state.items.filter(item => item.name !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const item = state.items.find(item => item.name === name);
      if (item) {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;
export default CartSlice.reducer;