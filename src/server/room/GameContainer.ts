import type {IMiniGame} from "../minigames/IMiniGame";
import type {IGameMode} from "../gamemodes/IGameMode";

export type GameContainer = {
    game: IMiniGame | IGameMode;
    gameState: unknown;
}