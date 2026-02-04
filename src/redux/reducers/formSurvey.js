import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  form: {},
  data: [],
};

const formSurvey = createSlice({
  name: "Form Survey",
  initialState,
  reducers: {
    addData: (state, action) => {
      state.form = { ...action.payload, id: state.data.length + 1 };
      state.data.push(state.form);
    },
    deleteData: (state, action) => {
      state.data = state.data.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addData, deleteData } = formSurvey.actions;
export default formSurvey.reducer;
