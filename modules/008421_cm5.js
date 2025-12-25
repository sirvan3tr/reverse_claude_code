function cm5(A) {
    let Q = [],
        B = A.match(/^\s*sed\s+/);
    if (!B) return Q;
    let G = A.slice(B[0].length);
    if (/-e[wWe]/.test(G) || /-w[eE]/.test(G)) throw Error("Dangerous flag combination detected");
    let Z = sI(G);
    if (!Z.success) throw Error(`Malformed shell syntax: ${Z.error}`);
    let Y = Z.tokens;
    try {
        let J = !1,
            X = !1;
        for (let I = 0; I < Y.length; I++) {
            let W = Y[I];
            if (typeof W !== "string") continue;
            if ((W === "-e" || W === "--expression") && I + 1 < Y.length) {
                J = !0;
                let K = Y[I + 1];
                if (typeof K === "string") Q.push(K), I++;
                continue
            }
            if (W.startsWith("--expression=")) {
                J = !0, Q.push(W.slice(13));
                continue
            }
            if (W.startsWith("-e=")) {
                J = !0, Q.push(W.slice(3));
                continue
            }
            if (W.startsWith("-")) continue;
            if (!J && !X) {
                Q.push(W), X = !0;
                continue
            }
            break
        }
    } catch (J) {
        throw Error(`Failed to parse sed command: ${J instanceof Error?J.message:"Unknown error"}`)
    }
    return Q
}

