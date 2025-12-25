var DDQ = U((Xm4) => {
    var fR1 = HDQ();

    function Jm4(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = fR1.escapeUri(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${fR1.escapeUri(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${fR1.escapeUri(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    Xm4.buildQueryString = Jm4
});
