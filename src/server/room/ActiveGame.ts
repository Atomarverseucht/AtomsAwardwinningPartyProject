import type {IGameMode} from "../gamemodes/IGameMode";
import type {IMiniGame} from "../minigames/IMiniGame";
import type {RoomController} from "./RoomController";
import type {clientPayload} from "../../shared/clientPayload";

export class ActiveGame {
    miniGame?: IMiniGame;

    constructor(readonly gameMode: IGameMode, readonly room: RoomController) {

    }

    onMessage(data: clientPayload, user: string): void {
        if (this.miniGame) {
            this.miniGame.actionMap.get(data.trigger)?.apply(data.data);
        } else {
            this.gameMode.actionMap.get(data.trigger)?.apply(data.data);
        }
    }
}