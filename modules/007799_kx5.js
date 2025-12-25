async function kx5(A, Q) {
    let B = ux5(A);
    if (B.length > 0) v9("at-mentions");
    let G = await Q.getAppState();
    return (await Promise.all(B.map(async (Y) => {
        try {
            let {
                filename: J,
                lineStart: X,
                lineEnd: I
            } = px5(Y), W = q4(J);
            if (DHA(W, G.toolPermissionContext)) return null;
            try {
                if (jA().statSync(W).isDirectory()) try {
                    let V = await M9.call({
                        command: `ls ${t6([W])}`,
                        description: `Lists files in ${W}`
                    }, Q);
                    n("tengu_at_mention_extracting_directory_success", {});
                    let H = V.data.stdout;
                    return {
                        type: "directory",
                        path: W,
                        content: H
                    }
                } catch {
                    return null
                }
            } catch {}
            return await LH0(W, Q, "tengu_at_mention_extracting_filename_success", "tengu_at_mention_extracting_filename_error", "at-mention", {
                offset: X,
                limit: I && X ? I - X + 1 : void 0
            })
        } catch {
            n("tengu_at_mention_extracting_filename_error", {})
        }
    }))).filter(Boolean)
}

