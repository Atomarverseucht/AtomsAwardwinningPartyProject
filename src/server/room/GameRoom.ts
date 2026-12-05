import type Identifiable from "../../shared/Identifiable";
import type {generalPlayerData, Player} from "../../shared/Player";
import type {IGamemodeRoom, IGameRoom} from "../Interfaces/IGameRoom";

export default class GameRoom implements IGameRoom {

    getCustomPlayer(id: string): Identifiable | undefined {
        throw new Error("Method not implemented.");
    }
    getGeneralPlayer(id: string): generalPlayerData | undefined {
        throw new Error("Method not implemented.");
    }

}

export class GameModeRoom extends GameRoom implements IGamemodeRoom {

    startNewMinigame(): void {
    }

}