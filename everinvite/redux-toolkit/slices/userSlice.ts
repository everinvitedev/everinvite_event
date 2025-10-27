// import { userData } from "@/types/common.type";
// import { createSlice } from "@reduxjs/toolkit";
// import { destroyCookie } from "nookies";
// import { userSliceData } from "../interfaces/interfaces";

// const initialState: userSliceData = {
//   isLoggedIn: false,
//   userData: null,
//   type: "Invitations"
// };

// export const userSlice = createSlice({
//   name: "userSlice",
//   // `createSlice` will infer the state type from the `initialState` argument
//   initialState,
//   reducers: {
//     setLoginData: (state, { payload }: { payload: userData }) => {
//       // state.email
//       state.userData = payload;
//       state.isLoggedIn = true;
//     },
//     checkLoggedInServer: (state, { payload }) => {
//       state.isLoggedIn = payload?.hasToken;
//       state.userData = payload?.userData;
//     },
//     logout: (state) => {
//       state.isLoggedIn = false;
//       state.userData = null;
//       // cookie.remove("privy_token");
//       // cookie.remove("user");

//       destroyCookie(null, "user", { path: "/" });
//       destroyCookie(null, process.env.NEXT_APP_TOKEN_NAME!, { path: "/" });

//       window.location.href = "/auth/login/";
//     },
//     userGivenType: (state, { payload }) => {
//       state.type = payload;
//     }
//   },
//   extraReducers: {}
// });

// export const { setLoginData, checkLoggedInServer, logout, userGivenType } =
//   userSlice.actions;

// export default userSlice.reducer;

import { userData } from "@/types/common.type";
import { createSlice } from "@reduxjs/toolkit";
import { destroyCookie } from "nookies";
import { userSliceData } from "../interfaces/interfaces";

const initialState: userSliceData = {
  isLoggedIn: false,
  userData: null,
  type: "Invitations",
  userSelectedCategoryData: "",
  email:''
};

export const userSlice = createSlice({
  name: "userSlice",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setLoginData: (state, { payload }: { payload: userData }) => {
      // state.email
      state.userData = payload;
      state.isLoggedIn = true;
    },
    checkLoggedInServer: (state, { payload }) => {
      state.isLoggedIn = payload?.hasToken;
      state.userData = payload?.user;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.userData = null;
      // cookie.remove("privy_token");
      // cookie.remove("user");

      destroyCookie(null, "user", { path: "/" });
      destroyCookie(null, process.env.NEXT_APP_TOKEN_NAME!, { path: "/" });

      window.location.href = "/auth/login/";
    },
    userGivenType: (state, { payload }) => {
      state.type = payload;
    },
    setUserSelectedCategoryData: (state, { payload }) => {
      state.userSelectedCategoryData = payload;
    },
    setUserGivenAuthEmail: (state, { payload }) => {
      state.email = payload;
    }
  },
  extraReducers: {}
});

export const {
  setLoginData,
  checkLoggedInServer,
  logout,
  userGivenType,
  setUserSelectedCategoryData,
  setUserGivenAuthEmail
} = userSlice.actions;

export default userSlice.reducer;
