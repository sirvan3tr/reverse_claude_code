function jX1(A, Q, B) {
    let G = !AS(A, B);
    if (Q === "read" && G) {
        let Z = Ah(A);
        return kt(Z).map((X) => TA1(X, "session")).filter((X) => X !== void 0)
    }
    if (Q === "write" || Q === "create") {
        let Z = [{
            type: "setMode",
            mode: "acceptEdits",
            destination: "session"
        }];
        if (G) {
            let Y = Ah(A),
                J = kt(Y);
            Z.push({
                type: "addDirectories",
                directories: J,
                destination: "session"
            })
        }
        return Z
    }
    return [{
        type: "setMode",
        mode: "acceptEdits",
        destination: "session"
    }]
}

