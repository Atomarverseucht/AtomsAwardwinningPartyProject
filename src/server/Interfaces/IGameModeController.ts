import type {IGameMode} from "../gamemodes/IGameMode";

export interface IGameModeController{
    selectGame(gameMode: string): IGameMode
}