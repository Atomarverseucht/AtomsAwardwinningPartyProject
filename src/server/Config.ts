import {RoomController} from "./room/RoomController";

export const makeRoom = (id: string) => new RoomController(id)