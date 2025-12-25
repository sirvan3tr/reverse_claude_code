async function Zs5() {
    let A = Gs5(),
        Q;
    try {
        Q = await dc2(A)
    } catch (B) {
        k(`Failed to create shell snapshot: ${B}`), Q = void 0
    }
    return {
        binShell: A,
        snapshotFilePath: Q
    }
}
