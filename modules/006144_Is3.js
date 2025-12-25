async function Is3(A) {
    if (v81(A)) {
        let Q = xA2(A);
        if (Q) {
            let B = await Ws3(Q);
            if (!B || jA2.lt(B, RA2())) {
                await new Promise((Z) => {
                    setTimeout(Z, 500)
                });
                let G = await g6(Q, ["--force", "--install-extension", "anthropic.claude-code"], {
                    env: A50()
                });
                if (G.code !== 0) throw Error(`${G.code}: ${G.error} ${G.stderr}`);
                B = RA2()
            }
            return B
        }
    }
    return null
}

