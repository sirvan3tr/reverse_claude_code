function mD8() {
    let A = x4() === "firstParty" ? BiQ : null;
    if (zB()) {
        if (!UM()) return [Xi(), UrA];
        if (CqA() || $qA()) {
            let G = [Xi(), alQ];
            if (Ji().hasAccess) G.push(nlQ);
            return G.push(UrA), G
        }
        if (NrA() && wZA()) return [Xi(), alQ, UrA];
        let B = [Xi(), gD8];
        if (Pg1()) B.push({
            value: "sonnet",
            label: "Sonnet",
            description: "Sonnet 4.5 with 200K context"
        });
        else if (Ji().hasAccess) B.push(nlQ);
        return B.push(UrA), B
    }
    let Q = [Xi(), QiQ()];
    if (x4() !== "firstParty") Q.push(bD8());
    if (Ji().hasAccess) Q.push(AiQ);
    if (A) Q.push(A);
    return Q
}

