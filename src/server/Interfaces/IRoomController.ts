import {Socket} from "socket.io";
import type {clientPayload} from "../../shared/clientPayload";

export interface IRoomController {

    initUser(socket: Socket, playerID: string): void;

    onMessage(data: clientPayload, user: string): void;

    exitUser(userID: string): void;
}
