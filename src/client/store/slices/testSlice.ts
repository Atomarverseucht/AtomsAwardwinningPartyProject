import {createSlice} from "@reduxjs/toolkit";

export type testCounterState = {
    value: number
}

const initialState: testCounterState = {
    value: 0
}

export const testSlice = createSlice({
    name: "test",
    initialState,
    reducers: {
        increment: (state) => {state.value += 1},
    }
})