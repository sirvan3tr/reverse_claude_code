async function LH0(A, Q, B, G, Z, Y) {
    let {
        offset: J,
        limit: X
    } = Y ?? {}, I = await Q.getAppState();
    if (DHA(A, I.toolPermissionContext)) return null;
    if (Z === "at-mention" && !E91(A)) try {
        let K = jA().statSync(A);
        return n("tengu_attachment_file_too_large", {
            size_bytes: K.size,
            mode: Z
        }), null
    } catch {}
    let W = Q.readFileState.get(A);
    if (W && Z === "at-mention") try {
        let K = Ew(A);
        if (W.timestamp <= K && K === W.timestamp) return n(B, {}), {
            type: "already_read_file",
            filename: A,
            content: {
                type: "text",
                file: {
                    filePath: A,
                    content: W.content,
                    numLines: W.content.split(`
`).length,
                    startLine: J ?? 1,
                    totalLines: W.content.split(`
`).length
                }
            }
        }
    } catch {}
    try {
        let K = {
            file_path: A,
            offset: J,
            limit: X
        };
        async function V() {
            if (Z === "compact") return {
                type: "compact_file_reference",
                filename: A
            };
            let D = await Q.getAppState();
            if (DHA(A, D.toolPermissionContext)) return null;
            try {
                let F = {
                        file_path: A,
                        offset: J ?? 1,
                        limit: yLA
                    },
                    E = await W3.call(F, Q);
                return n(B, {}), {
                    type: "file",
                    filename: A,
                    content: E.data,
                    truncated: !0
                }
            } catch {
                return n(G, {}), null
            }
        }
        let H = await W3.validateInput(K, Q);
        if (!H.result) {
            if (H.meta?.fileSize) return await V();
            return null
        }
        try {
            let D = await W3.call(K, Q);
            return n(B, {}), {
                type: "file",
                filename: A,
                content: D.data
            }
        } catch (D) {
            if (D instanceof D91) return await V();
            throw D
        }
    } catch {
        return n(G, {}), null
    }
}

