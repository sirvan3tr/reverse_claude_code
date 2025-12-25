var kh = U((U86) => {
    var xP1 = LA("node:fs"),
        $86 = (A) => {
            if (!A) return 0;
            if (typeof A === "string") return Buffer.byteLength(A);
            else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            else if (typeof A.start === "number" && typeof A.end === "number") return A.end + 1 - A.start;
            else if (A instanceof xP1.ReadStream) {
                if (A.path != null) return xP1.lstatSync(A.path).size;
                else if (typeof A.fd === "number") return xP1.fstatSync(A.fd).size
            }
            throw Error(`Body Length computation failed for ${A}`)
        };
    U86.calculateBodyLength = $86
});
