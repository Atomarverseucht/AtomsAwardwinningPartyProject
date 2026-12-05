import {configureStore} from "@reduxjs/toolkit";
import {testSlice} from "./slices/testSlice";
import {socketSlice} from "./slices/socketSlice";

export const store = configureStore({
    reducer: {
        test: testSlice.reducer,
        socket: socketSlice.reducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store