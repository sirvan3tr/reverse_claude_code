function nH1(A) {
    let Q = A.trim(),
        B = jA(),
        G = Q.match(/^([a-zA-Z0-9._-]+@[^:]+:.+?(?:\.git)?)(#(.+))?$/);
    if (G?.[1]) {
        let Z = G[1],
            Y = G[3];
        return Y ? {
            source: "git",
            url: Z,
            ref: Y
        } : {
            source: "git",
            url: Z
        }
    }
    if (Q.startsWith("http://") || Q.startsWith("https://")) {
        let Z = Q.match(/^([^#]+)(#(.+))?$/),
            Y = Z?.[1] || Q,
            J = Z?.[3];
        if (Y.endsWith(".git")) return J ? {
            source: "git",
            url: Y,
            ref: J
        } : {
            source: "git",
            url: Y
        };
        let X;
        try {
            X = new URL(Y)
        } catch (I) {
            return {
                source: "url",
                url: Y
            }
        }
        if (X.hostname === "github.com" || X.hostname === "www.github.com") {
            if (X.pathname.match(/^\/([^/]+\/[^/]+?)(\/|\.git|$)/)?.[1]) {
                let W = Y.endsWith(".git") ? Y : `${Y}.git`;
                return J ? {
                    source: "git",
                    url: W,
                    ref: J
                } : {
                    source: "git",
                    url: W
                }
            }
        }
        return {
            source: "url",
            url: Y
        }
    }
    if (Q.startsWith("./") || Q.startsWith("../") || Q.startsWith("/") || Q.startsWith("~")) {
        let Z = qG7(Q.startsWith("~") ? Q.replace(/^~/, NG7()) : Q);
        if (!B.existsSync(Z)) return {
            error: `Path does not exist: ${Z}`
        };
        let Y = B.statSync(Z);
        if (Y.isFile())
            if (Z.endsWith(".json")) return {
                source: "file",
                path: Z
            };
            else return {
                error: `File path must point to a .json file (marketplace.json), but got: ${Z}`
            };
        else if (Y.isDirectory()) return {
            source: "directory",
            path: Z
        };
        else return {
            error: `Path is neither a file nor a directory: ${Z}`
        }
    }
    if (Q.includes("/") && !Q.startsWith("@")) {
        if (Q.includes(":")) return null;
        let Z = Q.match(/^([^#]+)(#(.+))?$/),
            Y = Z?.[1] || Q,
            J = Z?.[3];
        return J ? {
            source: "github",
            repo: Y,
            ref: J
        } : {
            source: "github",
            repo: Y
        }
    }
    return null
}
