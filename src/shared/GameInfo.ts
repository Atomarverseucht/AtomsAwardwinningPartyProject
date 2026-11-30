
export interface GameInfoShared {
    readonly name: string,
    readonly description: string,
    readonly titlePicture: string,
    readonly Id: string,
}

export interface GameInfo extends GameInfoShared {
    readonly actions : {
        name: string,
        // trigger is an endpoint defined by the server, it could be a key ("A", "3" or maybe "enter")
        // or an Id of an UI-Element (Button, textfield or smth else)
        trigger: string,
    }[]
}
