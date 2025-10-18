import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existItem = state.items.find((x) => x.id === item.id);
      if (existItem) {
        state.items = state.items.map((x) =>
          x.id === existItem.id ? item : x
        );
      } else {
        state.items = [...state.items, item];
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
