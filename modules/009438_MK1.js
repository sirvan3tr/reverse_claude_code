function MK1(A) {
    try {
        if (!A) return {};
        let Q = {},
            B = A.split(/^## /gm).slice(1);
        for (let G of B) {
            let Z = G.trim().split(`
`);
            if (Z.length === 0) continue;
            let Y = Z[0];
            if (!Y) continue;
            let J = Y.split(" - ")[0]?.trim() || "";
            if (!J) continue;
            let X = Z.slice(1).filter((I) => I.trim().startsWith("- ")).map((I) => I.trim().substring(2).trim()).filter(Boolean);
            if (X.length > 0) Q[J] = X
        }
        return Q
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error("Failed to parse changelog")), {}
    }
}

