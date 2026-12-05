import type Identifiable from "../../shared/Identifiable";
import type {generalPlayerData} from "../../shared/Player";

export interface IGameRoom {

    getCustomPlayer(id: string): Identifiable | undefined;

    getGeneralPlayer(id: string): generalPlayerData | undefined;

}

export interface IGamemodeRoom extends IGameRoom {

    startNewMinigame(): void

}