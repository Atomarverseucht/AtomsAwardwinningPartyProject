import type {IGameMode} from "../gamemodes/IGameMode";
import type {IMiniGame} from "../minigames/IMiniGame";
import type {RoomController} from "./RoomController";
import type {clientPayload} from "../../shared/clientPayload";
import type {IGameInfoServer} from "../Interfaces/IGameInfoServer";
import type {IGameModeController} from "../Interfaces/IGameModeController";
import {makeGMControl} from "../Config";

export class ActiveGame {
    miniGame?: IMiniGame;
    gameModeController: IGameModeController;
    readonly gameMode: IGameMode;

    constructor( gameMode: string, readonly room: RoomController) {
        this.gameModeController = makeGMControl(room);
        this.gameMode = this.gameModeController.selectGame(gameMode);
    }

    onMessage(data: clientPayload, user: string): void {
        this.executeGameAction(this.miniGame ?? this.gameMode, data.trigger, data.data);
    }

    executeGameAction(game: IGameInfoServer, trigger: string, data?: string): void {
        return game.actionMap.get(trigger)?.function(data);
    }
}