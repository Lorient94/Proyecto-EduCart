// src/store/hooks.ts
//define hooks de Redux para usar en componentes
//sirve para evitar especificar tipos repetidamente
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./types";

//useDispatch envía acciones al store
export const useAppDispatch = () => useDispatch<AppDispatch>();
//useSelector selecciona datos del estado del store
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
