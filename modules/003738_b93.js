function b93() {
    if (uM() !== "linux" || !E8) return [];
    let A = [],
        Q = [...E8.filesystem.denyRead, ...E8.filesystem.allowWrite, ...E8.filesystem.denyWrite];
    for (let B of Q) {
        let G = NLA(B);
        if (IT(G)) A.push(B)
    }
    return A
}
