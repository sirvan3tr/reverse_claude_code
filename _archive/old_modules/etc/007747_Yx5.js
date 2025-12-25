async function Yx5(A) {
    let Q = A ? ["fetch", "origin", `${A}:${A}`] : ["fetch", "origin"],
        {
            code: B,
            stderr: G
        } = await WQ("git", Q);
    if (B !== 0)
        if (A && G.includes("refspec")) {
            k(`Specific branch fetch failed, trying to fetch ref: ${A}`);
            let {
                code: Z,
                stderr: Y
            } = await WQ("git", ["fetch", "origin", A]);
            if (Z !== 0) t(Error(`Failed to fetch from remote origin: ${Y}`))
        } else t(Error(`Failed to fetch from remote origin: ${G}`))
}
