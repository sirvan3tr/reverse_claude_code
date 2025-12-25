function nB(A, Q) {
    if (A === "policySettings" || A === "flagSettings") return {
        error: null
    };
    let B = PC(A);
    if (!B) return {
        error: null
    };
    try {
        let G = bK9(B);
        if (!jA().existsSync(G)) jA().mkdirSync(G);
        let Z = gB(A);
        if (!Z && jA().existsSync(B)) {
            let J = WF(B),
                X = R5(J);
            if (X === null) return {
                error: Error(`Invalid JSON syntax in settings file at ${B}`)
            };
            if (X && typeof X === "object") Z = X, k(`Using raw settings from ${B} due to validation failure`)
        }
        let Y = IgA(Z || {}, Q, (J, X, I, W) => {
            if (X === void 0 && W && typeof I === "string") {
                delete W[I];
                return
            }
            if (Array.isArray(X)) return X;
            return
        });
        if (TC.markInternalWrite(A), dR(B, JSON.stringify(Y, null, 2) + `
`), XT(), A === "localSettings") LN0(VfA("localSettings"), nQ())
    } catch (G) {
        let Z = Error(`Failed to read raw settings from ${B}: ${G}`);
        return t(Z), {
            error: Z
        }
    }
    return {
        error: null
    }
}

