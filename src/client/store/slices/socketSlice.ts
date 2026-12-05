import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {ServerState} from "../../../shared/serverPayload";
import type {Player} from "../../../shared/Player";

const initialState: ServerState = {
    userList: [],
    ownId: "",
}

export const socketSlice = createSlice({
    name: "test",
    initialState,
    reducers: {
        statePatched(state, action: PayloadAction<Partial<ServerState>>) {
            Object.assign(state, action.payload);
        },
    }
})

export const { statePatched } = socketSlice.actions;