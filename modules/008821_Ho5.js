function Ho5(A) {
    let Q = jA();
    try {
        if (Q.existsSync(A)) {
            if (Q.statSync(A).isDirectory()) {
                if (Q.readdirStringSync(A).length === 0) Q.rmdirSync(A), k(`Removed empty directory at ${A}`)
            }
        }
    } catch (B) {
        k(`Could not remove empty directory at ${A}: ${B}`)
    }
}

