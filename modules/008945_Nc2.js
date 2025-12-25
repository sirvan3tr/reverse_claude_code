function Nc2(A, Q) {
    if (!HDA(A)) return [];
    if (Gr5(A)) return [];
    let B = A.slice(1).toLowerCase().trim();
    if (B === "") {
        let J = Q.filter((H) => !H.isHidden),
            X = [],
            I = [],
            W = [],
            K = [];
        J.forEach((H) => {
            if (H.type === "prompt" && H.source === "localSettings") X.push(H);
            else if (H.type === "prompt" && H.source === "projectSettings") I.push(H);
            else if (H.type === "prompt" && H.source === "policySettings") W.push(H);
            else K.push(H)
        });
        let V = (H, D) => H.userFacingName().localeCompare(D.userFacingName());
        return X.sort(V), I.sort(V), W.sort(V), K.sort(V), [...X, ...I, ...W, ...K].map((H) => qc2(H))
    }
    let G = Q.filter((J) => !J.isHidden).map((J) => {
        let X = J.userFacingName(),
            I = X.split(Br5).filter(Boolean);
        return {
            nameKey: X,
            descriptionKey: J.description.split(" ").map((W) => Xr5(W)).filter(Boolean),
            partKey: I.length > 1 ? I : void 0,
            commandName: X,
            command: J,
            aliasKey: J.aliases
        }
    });
    return new Wq(G, {
        includeScore: !0,
        threshold: 0.3,
        location: 0,
        distance: 100,
        keys: [{
            name: "commandName",
            weight: 3
        }, {
            name: "partKey",
            weight: 2
        }, {
            name: "aliasKey",
            weight: 2
        }, {
            name: "descriptionKey",
            weight: 0.5
        }]
    }).search(B).map((J) => {
        let X = J.item.command,
            I = Jr5(B, X.aliases);
        return qc2(X, I)
    })
}

