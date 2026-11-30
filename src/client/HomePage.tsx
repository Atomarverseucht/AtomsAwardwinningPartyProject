import React from "react";
import {Button} from "react-bootstrap";

export function HomePage() {
    function fun() {
    }

    return (
        <>
            <p> This is an example.</p>
            {/* @ts-ignore */}
            <Button variant="primary" onClick={fun}>
                hi
            </Button>
        </>
    );
}