import {RoomController} from "./room/RoomController";
import {GameModeController} from "./gamemodes/GameModeController";
import type {IRoomController} from "./Interfaces/IRoomController";

export const makeRoom = (id: string) => new RoomController(id)

export const makeGMControl = (room: IRoomController) => new GameModeController(room);