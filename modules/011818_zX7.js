function zX7(A, Q) {
    if (A.startsWith(`${o$}${o$}`)) {
        let G = A.slice(1);
        if (kQ() === "windows" && G.match(/^\/[a-z]\//i)) {
            let Z = G[1]?.toUpperCase() ?? "C",
                Y = G.slice(2),
                J = `${Z}:\\`;
            return {
                relativePattern: Y.startsWith("/") ? Y.slice(1) : Y,
                root: J
            }
        }
        return {
            relativePattern: G,
            root: o$
        }
    } else if (A.startsWith(`~${o$}`)) return {
        relativePattern: A.slice(1),
        root: BX7()
    };
    else if (A.startsWith(o$)) return {
        relativePattern: A,
        root: FX7(Q)
    };
    let B = A;
    if (A.startsWith(`.${o$}`)) B = A.slice(2);
    return {
        relativePattern: B,
        root: null
    }
}

