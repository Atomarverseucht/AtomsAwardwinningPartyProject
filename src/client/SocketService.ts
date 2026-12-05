import { io as socketIO } from "socket.io-client";
import type {ServerPayload, ServerState} from "../shared/serverPayload";
import type {clientPayload} from "../shared/clientPayload";
import {useAppDispatch} from "./store/hooks";
import {socketSlice, statePatched} from "./store/slices/socketSlice";

export let connService: connectService

export class connectService {
    private socket;

    constructor( readonly roomID?: string){
        const id = roomID ?? randomString();
        const token = localStorage.getItem("token");
        this.socket = socketIO("http://localhost:3000", {
            auth: { token },
            query: { room: id, playerID: this.getPlayerId() }
        })
        this.socket.on("message", (data) => this.onMessage(data));
        connService = this;
    }

    private onMessage(data: Partial<ServerState>){
        const dispatch = useAppDispatch();
        dispatch(statePatched(data));
    }

    public sendMessage(data: clientPayload){
        console.log("sendMessage");
        this.socket.send(data);
    }

    public getPlayerId(): string {
        let id = localStorage.getItem("playerId");
        if (!id) {
            id = crypto.randomUUID();
            localStorage.setItem("playerId", id);
        }
        return id;
    }
}

export function randomString(length = 4): string {
    return Math.random().toString(36).substring(2, 2 + length);
}