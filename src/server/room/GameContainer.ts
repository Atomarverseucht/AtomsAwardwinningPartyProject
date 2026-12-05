import type {IMiniGame} from "../minigames/IMiniGame";
import type {IGameMode} from "../gamemodes/IGameMode";
import type {IGameInfoServer} from "../Interfaces/IGameInfoServer";
import type Identifiable from "../../shared/Identifiable";

export type GameContainer = {
    game: IMiniGame | IGameMode;
    gameState: unknown;
}