import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  firstName: "",
  lastName: "",
  age: "",
  address: "",
  phoneNumber: "",
};

const userSlice = createSlice({
  name: "userData",
  initialState,
  reducers: {
    setUserInfo: (state, action) => {
      const { firstName, lastName, age, address, phoneNumber } = action.payload;
      state.firstName = firstName;
      state.lastName = lastName;
      state.age = age;
      state.address = address;
      state.phoneNumber = phoneNumber;
    },
  },
});

export const { setUserInfo } = userSlice.actions;

export default userSlice.reducer;
