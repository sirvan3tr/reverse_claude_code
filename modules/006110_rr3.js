function rr3(A) {
    let Q = [],
        B = jA(),
        G = or3(A),
        Z = UA2[A.toLowerCase()];
    if (!Z) return Q;
    for (let Y of G) {
        if (!B.existsSync(Y)) continue;
        for (let J of Z) {
            let X = new RegExp("^" + J + ".*$"),
                I = B.readdirSync(Y).filter((W) => X.test(W.name) && B.statSync(aH.join(Y, W.name)).isDirectory()).map((W) => aH.join(Y, W.name));
            for (let W of I) {
                let K = wTA.platform() === "linux" ? W : aH.join(W, "plugins");
                if (B.existsSync(K)) Q.push(K)
            }
        }
    }
    return Q.filter((Y, J) => Q.indexOf(Y) === J)
}

