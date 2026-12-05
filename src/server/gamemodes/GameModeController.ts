import type {IGameModeController} from "../Interfaces/IGameModeController";
import type { IGameMode } from "./IGameMode";
import type {IRoomController} from "../Interfaces/IRoomController";

export class GameModeController implements IGameModeController {
    constructor(readonly room: IRoomController) {
    }

    selectGame(gameMode: string): IGameMode {
        throw new Error("Method not implemented.");
    }

}