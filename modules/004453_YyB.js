async function YyB(A) {
    if (tQ1 && tQ1.versions) {
        let Q = tQ1.versions;
        if (Q.bun) A.set("Bun", Q.bun);
        else if (Q.deno) A.set("Deno", Q.deno);
        else if (Q.node) A.set("Node", Q.node)
    }
    A.set("OS", `(${EXA.arch()}-${EXA.type()}-${EXA.release()})`)
}
