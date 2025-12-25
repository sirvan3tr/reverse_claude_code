function eB4(A) {
    try {
        let Q = A.map((G, Z) => {
            if (G === null || G === void 0) return String(G);
            let Y = typeof G;
            if (Y === "string") return G;
            if (Y === "number" || Y === "boolean") return String(G);
            if (Y === "object") throw Error(`Cannot quote argument at index ${Z}: object values are not supported`);
            if (Y === "symbol") throw Error(`Cannot quote argument at index ${Z}: symbol values are not supported`);
            if (Y === "function") throw Error(`Cannot quote argument at index ${Z}: function values are not supported`);
            throw Error(`Cannot quote argument at index ${Z}: unsupported type ${Y}`)
        });
        return {
            success: !0,
            quoted: G5A.quote(Q)
        }
    } catch (Q) {
        if (Q instanceof Error) t(Q);
        return {
            success: !1,
            error: Q instanceof Error ? Q.message : "Unknown quote error"
        }
    }
}

