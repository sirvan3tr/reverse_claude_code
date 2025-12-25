async function hx5(A) {
    let Q = await A.getAppState();
    return (await Promise.all(vk(A.readFileState).map(async (G) => {
        let Z = A.readFileState.get(G);
        if (!Z) return null;
        if (Z.offset !== void 0 || Z.limit !== void 0) return null;
        let Y = q4(G);
        if (DHA(Y, Q.toolPermissionContext)) return null;
        try {
            if (Ew(Y) <= Z.timestamp) return null;
            let J = {
                file_path: Y
            };
            if (!(await W3.validateInput(J, A)).result) return null;
            let I = await W3.call(J, A),
                W = A.agentId ?? h0();
            if (Y === To(W)) {
                let K = vm(W);
                return {
                    type: "todo",
                    content: K,
                    itemCount: K.length,
                    context: "file-watch"
                }
            }
            if (I.data.type === "text") {
                if (HJ0(Z.content, I.data.file.content) === "") return null;
                return {
                    type: "edited_text_file",
                    filename: Y,
                    snippet: HJ0(Z.content, I.data.file.content)
                }
            }
            if (I.data.type === "image") try {
                let K = await BQ0(Y);
                return {
                    type: "edited_image_file",
                    filename: Y,
                    content: K
                }
            } catch (K) {
                return t(K), n("tengu_watched_file_compression_failed", {
                    file: Y
                }), null
            }
        } catch {
            return n("tengu_watched_file_stat_error", {}), null
        }
    }))).filter((G) => G !== null)
}
