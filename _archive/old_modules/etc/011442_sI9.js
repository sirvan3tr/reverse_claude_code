async function sI9() {
    let A = rI9();
    if (A.length === 0) return dZ7();
    let Q = await pO0(async () => {
            let Z = cO0(),
                Y = lO0(),
                J = Z;
            if (!Z.lastComputedDate) {
                k("Stats cache empty, processing all historical data");
                let X = await ZfA(A, {
                    toDate: Y
                });
                if (X.sessionStats.length > 0) J = GfA(Z, X, Y), X6A(J)
            } else if (wFA(Z.lastComputedDate, Y)) {
                let X = eI9(Z.lastComputedDate);
                k(`Stats cache stale (${Z.lastComputedDate}), processing ${X} to ${Y}`);
                let I = await ZfA(A, {
                    fromDate: X,
                    toDate: Y
                });
                if (I.sessionStats.length > 0 || I.dailyActivity.length > 0) J = GfA(Z, I, Y), X6A(J);
                else J = {
                    ...Z,
                    lastComputedDate: Y
                }, X6A(J)
            }
            return J
        }),
        B = aI9(),
        G = await ZfA(A, {
            fromDate: B,
            toDate: B
        });
    return uZ7(Q, G)
}
