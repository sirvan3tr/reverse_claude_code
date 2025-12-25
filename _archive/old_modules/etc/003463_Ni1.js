async function Ni1() {
    if (reA) return reA.default;
    if (DG()) try {
        let B = await Promise.resolve().then(() => (eKB(), tKB)),
            G = B.sharp || B.default;
        return reA = {
            default: G
        }, G
    } catch {
        console.warn("Native image processor not available, falling back to sharp")
    }
    let A = await Promise.resolve().then(() => l(qi1(), 1)),
        Q = A?.default || A;
    return reA = {
        default: Q
    }, Q
}
