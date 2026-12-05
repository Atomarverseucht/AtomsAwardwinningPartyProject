import type Identifiable from "./Identifiable";

export interface GameInfoShared extends Identifiable {
    readonly name: string,
    readonly description: string,
    readonly titlePicture: string,
}

export interface GameInfoClient extends GameInfoShared {
    readonly actions: ActionClient[];
}

export interface ActionShared {
    readonly name: string,
}

export interface ActionClient extends ActionShared {
    readonly trigger: string
}
