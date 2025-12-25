function d97(A) {
    let B = zQ().sandbox?.excludedCommands ?? [];
    if (B.length === 0) return !1;
    for (let G of B) {
        let Z = qE0(G);
        switch (Z.type) {
            case "exact":
                if (A.trim() === Z.command) return !0;
                break;
            case "prefix": {
                let Y = A.trim();
                if (Y === Z.prefix || Y.startsWith(Z.prefix + " ")) return !0;
                break
            }
        }
    }
    return !1
}

