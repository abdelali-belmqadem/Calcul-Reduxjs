import { configureStore } from '@reduxjs/toolkit'
import calcReducer from "../features/calculer/calculeSlice";

export const store = configureStore({ 
    reducer : {calc : calcReducer },
})