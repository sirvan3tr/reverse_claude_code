async function vG7(A) {
    try {
        let Q = await J6A.readdir(A, {
                withFileTypes: !0
            }),
            B = [];
        for (let G of Q)
            if (G.isDirectory() || G.isSymbolicLink()) {
                let Z = vs.join(A, G.name, "SKILL.md");
                try {
                    await J6A.access(Z), B.push(G.name)
                } catch {}
            } return B
    } catch (Q) {
        let B = Q instanceof Error ? Q.message : String(Q);
        return k(`Failed to read skill directories from ${A}: ${B}`, {
            level: "error"
        }), t(Q instanceof Error ? Q : Error(`Failed to read skill directories: ${B}`)), []
    }
}

