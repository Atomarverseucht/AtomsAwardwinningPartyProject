import { Socket } from "socket.io";
import type {Player} from "../../shared/Player";
import type {ServerPayload} from "../../shared/serverPayload";
import type {clientPayload} from "../../shared/clientPayload";
import type {IRoomController} from "../Interfaces/IRoomController";
import {ActiveGame} from "./ActiveGame";
import Lobby from "./Lobby";

export class RoomController implements IRoomController {
    public users = new Map<string, Player>();
    private userCount = 1;
    private sockets = new Map<string, Socket>();
    private activeGame?: ActiveGame;
    private lobby?: Lobby;

    constructor(private readonly roomId: string) {
        this.lobby = new Lobby(this)
    }

    initUser(socket: Socket, playerID: string) {
        console.log("conn.init")
        const p = Array.from(this.users.entries()).find(([ connId , _]) => connId === playerID);
        let user: Player = {general: {name: "", isOnline: true}, frontendId: ""};
        if(p){
            const [oldK, pl] = p
            this.users.delete(oldK);
            this.sockets.delete(oldK);
            pl.general.isOnline = true;
            user = pl
        } else {
            const name = `Player ${this.userCount}`
            this.userCount++;
            user.general = {name: name, isOnline: true};
            user.frontendId = playerID;
        }
        this.users.set(socket.id, user);
        const pl = this.makePayload("init", user.frontendId)
        this.sockets.set(socket.id, socket);
        socket.send(pl);
    }

    onMessage(data: clientPayload, user: string) {
        console.log(`server.onMessage ${data} from ${user}`);
    }

    broadcast(payload: ServerPayload) {
        this.sockets.forEach((socket: Socket) => {socket.send(payload)});
    }

    send(user: string, data: ServerPayload) {
        this.sockets.get(user)?.send(data);
    }

    exitUser(userID: string){
        const player = this.users.get(userID);
        if (player) {
            player.general.isOnline = false;
            this.users.delete(userID);
            this.users.set(userID, player)
        }
    }

    public getPlayers() {
        return Array.from(this.users.values()).filter(p => p.general.isOnline)
    }

    makePayload(type: "init" | "turn" | "names", ownUserId?: string): ServerPayload {
        switch (type) {
            case "init":
                return {
                    userList: this.getPlayers(),
                    ownId: ownUserId
                };
            default:
                return {
                    userList: this.getPlayers(),
                };
        }
    }

    startGame(gameMode: string) {
        this.activeGame = new ActiveGame(gameMode, this);
    }
}