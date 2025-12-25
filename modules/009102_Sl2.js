async function Sl2() {
    if (!await gN()) return null;
    if (await ks5()) return null;
    let {
        stdout: Q,
        code: B
    } = await WQ("git", ["diff", "HEAD", "--shortstat"], {
        timeout: aW1,
        preserveOutputOnError: !1
    });
    if (B === 0) {
        let V = fs5(Q);
        if (V && V.filesCount > xs5) return {
            stats: V,
            perFileStats: new Map,
            hunks: new Map
        }
    }
    let {
        stdout: G,
        code: Z
    } = await WQ("git", ["diff", "HEAD", "--numstat"], {
        timeout: aW1,
        preserveOutputOnError: !1
    });
    if (Z !== 0) return null;
    let {
        stats: Y,
        perFileStats: J
    } = ys5(G), {
        stdout: X,
        code: I
    } = await WQ("git", ["diff", "HEAD"], {
        timeout: aW1,
        preserveOutputOnError: !1
    });
    if (I !== 0) return {
        stats: Y,
        perFileStats: J,
        hunks: new Map
    };
    let W = vs5(X),
        K = h$0 - J.size;
    if (K > 0) {
        let V = await bs5(K);
        if (V) {
            Y.filesCount += V.size;
            for (let [H, D] of V) J.set(H, D)
        }
    }
    return {
        stats: Y,
        perFileStats: J,
        hunks: W
    }
}

