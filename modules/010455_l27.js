async function l27(A, Q) {
    let B = [],
        G = new Set;
    async function Z(Y) {
        if (Q.aborted) return;
        try {
            let J = await d69(Y);
            if (J.isDirectory()) {
                let X = J.dev !== void 0 && J.ino !== void 0 ? `${J.dev}:${J.ino}` : await d27(Y);
                if (G.has(X)) {
                    k(`Skipping already visited directory (circular symlink): ${Y}`);
                    return
                }
                G.add(X)
            }
        } catch (J) {
            let X = J instanceof Error ? J.message : String(J);
            k(`Failed to stat directory ${Y}: ${X}`);
            return
        }
        try {
            let J = await g27(Y, {
                withFileTypes: !0
            });
            for (let X of J) {
                if (Q.aborted) break;
                let I = nV1(Y, X.name);
                try {
                    if (X.isSymbolicLink()) try {
                            let W = await d69(I);
                            if (W.isDirectory()) await Z(I);
                            else if (W.isFile() && X.name.endsWith(".md")) B.push(I)
                        } catch (W) {
                            let K = W instanceof Error ? W.message : String(W);
                            k(`Failed to follow symlink ${I}: ${K}`)
                        } else if (X.isDirectory()) await Z(I);
                        else if (X.isFile() && X.name.endsWith(".md")) B.push(I)
                } catch (W) {
                    let K = W instanceof Error ? W.message : String(W);
                    k(`Failed to access ${I}: ${K}`)
                }
            }
        } catch (J) {
            let X = J instanceof Error ? J.message : String(J);
            k(`Failed to read directory ${Y}: ${X}`)
        }
    }
    return await Z(A), B
}
