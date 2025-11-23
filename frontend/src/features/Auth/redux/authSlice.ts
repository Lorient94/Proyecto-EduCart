// src/features/Auth/redux/authSlice.ts
// Redux slice para manejar autenticación de usuarios
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//definición de la interfaz del usuario y el estado de autenticación
interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  role: "USER" | "ADMIN";
  is_admin?: boolean;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};
//crea el slice de autenticación con reducers para login y logout
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    //actualiza el estado al hacer login
    login: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    }, //resetea el estado al hacer logout
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
  },
});
//exporta las acciones y el reducer
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
