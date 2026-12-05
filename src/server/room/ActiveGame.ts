import type {IGameMode} from "../gamemodes/IGameMode";
import type {IMiniGame} from "../minigames/IMiniGame";
import type {RoomController} from "./RoomController";
import type {clientPayload} from "../../shared/clientPayload";
import type {IGameInfoServer} from "../Interfaces/IGameInfoServer";
import type {IGameModeController} from "../Interfaces/IGameModeController";
import {makeGMControl} from "../Config";
import type Identifiable from "../../shared/Identifiable";
import type {GameContainer} from "./GameContainer";
import type Lobby from "./Lobby";

export class ActiveGame {
    miniGame?: GameContainer;
    gameModeController: IGameModeController;
    gameMode?: GameContainer;
    lobby?: Lobby;


    constructor( gameSelect: string, readonly room: RoomController) {
        this.gameModeController = makeGMControl(room);
        const gamem = this.gameModeController.selectGame(gameSelect);
        this.gameMode = {
            game: gamem,
            gameState: gamem.initState
        }
    }

    onMessage(data: clientPayload, user: string): void {
        const game: GameContainer = this.miniGame ?? this.gameMode!;
        this.executeGameAction(user, game, data.trigger, data.data);
    }

    executeGameAction<T>(userId: string, game: GameContainer, trigger: string, data?: T): void {
        const user = this.room.users.get(userId)!;
        return game.game.actionMap.get(trigger)?.function(data, user.gameSpecific!, user.general, game);
    }
}