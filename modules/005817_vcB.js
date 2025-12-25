function vcB(A, Q) {
    let B = xcB((G) => {
        return G.addIssue = (Z) => {
            if (typeof Z === "string") G.issues.push(mB.issue(Z, G.value, B._zod.def));
            else {
                let Y = Z;
                if (Y.fatal) Y.continue = !1;
                Y.code ?? (Y.code = "custom"), Y.input ?? (Y.input = G.value), Y.inst ?? (Y.inst = B), Y.continue ?? (Y.continue = !B._zod.def.abort), G.issues.push(mB.issue(Y))
            }
        }, A(G.value, G)
    }, Q);
    return B
}

