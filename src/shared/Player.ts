import type Identifiable from "./Identifiable";

export type Player = {

    gameSpecific?: Identifiable;

    miniGameSpecific?: Identifiable;

    general: generalPlayerData;

    frontendId: string;
}

export type generalPlayerData = {
    name: string;
    isOnline: boolean;
}
