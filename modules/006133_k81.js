function k81() {
    try {
        return Gs3().flatMap((B) => {
            try {
                return jA().readdirSync(B).filter((G) => G.name.endsWith(".lock")).map((G) => {
                    let Z = s30(B, G.name);
                    return {
                        path: Z,
                        mtime: jA().statSync(Z).mtime
                    }
                })
            } catch (G) {
                return t(G), []
            }
        }).sort((B, G) => G.mtime.getTime() - B.mtime.getTime()).map((B) => B.path)
    } catch (A) {
        return t(A), []
    }
}

