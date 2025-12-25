async function F5(A) {
    try {
        Jt3(A);
        let Q = process.env.BROWSER,
            B = process.platform;
        if (B === "win32") {
            if (Q) {
                let {
                    code: Z
                } = await WQ(Q, [`"${A}"`]);
                return Z === 0
            }
            let {
                code: G
            } = await WQ("rundll32", ["url,OpenURL", A], {});
            return G === 0
        } else {
            let G = Q || (B === "darwin" ? "open" : "xdg-open"),
                {
                    code: Z
                } = await WQ(G, [A]);
            return Z === 0
        }
    } catch (Q) {
        return !1
    }
}
