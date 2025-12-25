async function cn1() {
    try {
        let [A, Q, B, G, Z, Y] = await Promise.all([O63(), dg(), H11(), ozB(), T0A(), sLA()]);
        return {
            commitHash: A,
            branchName: Q,
            remoteUrl: B,
            isHeadOnRemote: G,
            isClean: Z,
            worktreeCount: Y
        }
    } catch (A) {
        return null
    }
}
