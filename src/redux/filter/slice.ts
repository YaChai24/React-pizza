import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FilterSliceState, Sort, SortPopup } from "./types";

const initialState: FilterSliceState = {
  searchInput: "",
  categoriesId: 0,
  currentPage: 1,
  sortType: { name: "популярности (DESC)", sort: SortPopup.RATING_DESC, order: "desc" },
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setCategoriesId(state, action: PayloadAction<number>) {
      state.categoriesId = action.payload;
    },
    setSearchInput(state, action: PayloadAction<string>) {
      state.searchInput = action.payload;
    },
    setSortType(state, action: PayloadAction<Sort>) {
      state.sortType = action.payload;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setFilters(state, action: PayloadAction<FilterSliceState>) {
      if (Object.keys(action.payload).length) {
      state.sortType = action.payload.sortType;
      state.categoriesId = Number(action.payload.categoriesId);
      state.currentPage = Number(action.payload.currentPage);
      } else {
        state.currentPage = 1;
        state.categoriesId = 0;
        state.sortType = {
          name: 'популярности',
          sort: SortPopup.PRICE_DESC,
          order: 'desc',
        }
      }
    },
  },
});



export const {
  setCategoriesId,
  setSortType,
  setCurrentPage,
  setFilters,
  setSearchInput,
} = filterSlice.actions;

export default filterSlice.reducer;
