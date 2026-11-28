import type {Player} from "./Player";

export type ServerPayload = Partial<ServerState>;

export type ServerState = {
    readonly userList: Player[];
    readonly ownId: string;
};