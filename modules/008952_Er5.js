function Er5(A) {
    let Q = Oc2.get(A);
    if (Q) return Q;
    try {
        let Z = jA().readdirSync(A).filter((Y) => Y.isDirectory() && !Y.name.startsWith(".")).map((Y) => ({
            name: Y.name,
            path: Kr5(A, Y.name),
            type: "directory"
        })).slice(0, 100);
        return Oc2.set(A, Z), Z
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), []
    }
}
