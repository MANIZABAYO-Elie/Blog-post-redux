import { configureStore } from "@reduxjs/toolkit";
import postReducer  from "../blog/blogSlice";

// configuring redux store

export const store = configureStore({
    reducer:{
        post:postReducer
    }
})
export type RootState = ReturnType<typeof store.getState>

