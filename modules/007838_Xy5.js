async function Xy5(A, Q, B) {
    let G = Object.entries(A).map(([J, X]) => ({
            filename: J,
            ...X
        })).filter((J) => !Vy5(J.filename, Q.agentId)).sort((J, X) => X.timestamp - J.timestamp).slice(0, B),
        Z = await Promise.all(G.map(async (J) => {
            let X = await LH0(J.filename, {
                ...Q,
                fileReadingLimits: {
                    maxTokens: Zy5
                }
            }, "tengu_post_compact_file_restore_success", "tengu_post_compact_file_restore_error", "compact");
            return X ? Q4(X) : null
        })),
        Y = 0;
    return Z.filter((J) => {
        if (J === null) return !1;
        let X = iG(JSON.stringify(J));
        if (Y + X <= Gy5) return Y += X, !0;
        return !1
    })
}

