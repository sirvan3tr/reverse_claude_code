var vxQ = U((Ta6) => {
    var Nk1 = yxQ();

    function ja6(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = Nk1.escapeUri(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${Nk1.escapeUri(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${Nk1.escapeUri(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    Ta6.buildQueryString = ja6
});
