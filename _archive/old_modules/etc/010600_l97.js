async function l97(A, Q, B) {
    try {
        let G = JSON.parse(A),
            {
                content: Z,
                type: Y,
                schema: J
            } = await FZ0(G, B.tool, B.server);
        if (!await OTA(Z)) {
            if (Array.isArray(Z)) return {
                stdout: B89(Z),
                structuredContent: Z,
                rawOutputPath: void 0
            };
            else if (typeof Z === "string") return {
                stdout: Z,
                structuredContent: void 0,
                rawOutputPath: void 0
            };
            return null
        }
        let I = typeof Z === "string" ? Z : JSON.stringify(Z, null, 2),
            W = Date.now(),
            V = `mcp-cli-${Q.replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,30)}-${W}`,
            H = await mBA(I, V);
        if (dBA(H)) return null;
        let D = d81(Y, J);
        return {
            stdout: p81(H.filepath, H.originalSize, D, WbA()),
            structuredContent: void 0,
            rawOutputPath: H.filepath
        }
    } catch (G) {
        return t(G), null
    }
}
