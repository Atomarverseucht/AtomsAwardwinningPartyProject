import React from "react";
import {Button} from "react-bootstrap";

export function HomePage() {
    function fun() {
    }


    // @ts-ignore
    return (
        <>
            <p> This is an example.</p>
            <Button variant="primary" onClick={fun}>
                hi
            </Button>
        </>
    );
}