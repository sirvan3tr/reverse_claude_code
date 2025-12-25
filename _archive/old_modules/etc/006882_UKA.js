function UKA(A, Q) {
    if (!oG()) return;
    let B = [],
        G = new Set;
    for (let Z of A) {
        let Y = {};
        for (let [J, X] of Object.entries(Z.trackedFileBackups)) {
            let I = B72(J);
            G.add(I), Y[I] = X
        }
        B.push({
            ...Z,
            trackedFileBackups: Y
        })
    }
    Q({
        snapshots: B,
        trackedFiles: G
    })
}
