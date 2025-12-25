var dxQ = U((Qo6) => {
    var Mk1 = mxQ();

    function Ao6(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = Mk1.escapeUri(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${Mk1.escapeUri(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${Mk1.escapeUri(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    Qo6.buildQueryString = Ao6
});
