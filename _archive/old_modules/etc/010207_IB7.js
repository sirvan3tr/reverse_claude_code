async function IB7(A, Q, B) {
    let G = [],
        Z = [];
    for (let Y of A) {
        let J = Q.get(Y);
        if (!J) continue;
        Kq0(B, Y, "installing");
        try {
            await FP(J.source), G.push(Y), Kq0(B, Y, "installed"), O31(), Ho(), await WB7(Y, B)
        } catch (X) {
            let I = X instanceof Error ? X.message : String(X);
            Z.push({
                name: Y,
                error: I
            }), Kq0(B, Y, "failed", I), t(X instanceof Error ? X : Error(String(X)))
        }
    }
    return {
        installed: G,
        failed: Z
    }
}
