var SmA, sQQ, FB4, tQQ = (A, ...Q) => {
        try {
            return !!A(...Q)
        } catch (B) {
            return !1
        }
    },
    EB4, rQQ = 65536,
    iw1, PmA, zB4 = async (A) => {
        if (A == null) return 0;
        if (o1.isBlob(A)) return A.size;
        if (o1.isSpecCompliantForm(A)) return (await new Request(x7.origin, {
            method: "POST",
            body: A
        }).arrayBuffer()).byteLength;
        if (o1.isArrayBufferView(A) || o1.isArrayBuffer(A)) return A.byteLength;
        if (o1.isURLSearchParams(A)) A = A + "";
        if (o1.isString(A)) return (await FB4(A)).byteLength
    }, CB4 = async (A, Q) => {
        let B = o1.toFiniteNumber(A.getContentLength());
        return B == null ? zB4(Q) : B
    }, eQQ;
