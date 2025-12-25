var aHQ = U((Eu4) => {
    var jR1 = nHQ();

    function Fu4(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = jR1.escapeUri(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${jR1.escapeUri(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${jR1.escapeUri(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    Eu4.buildQueryString = Fu4
});
