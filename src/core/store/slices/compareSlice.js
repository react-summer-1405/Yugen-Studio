import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedCourseId: null,
};

const compareSlice = createSlice({
  name: "compare",
  initialState,
  reducers: {
    selectCourse: (state, action) => {
      state.selectedCourseId = action.payload;
    },
    clearCompare: (state) => {
      state.selectedCourseId = null;
    },
  },
});

export const { selectCourse, clearCompare } = compareSlice.actions;

export default compareSlice.reducer;
