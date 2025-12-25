var qzQ = U((na4) => {
    var wzQ = typeof TextEncoder == "function" ? new TextEncoder : null,
        ia4 = (A) => {
            if (typeof A === "string") {
                if (wzQ) return wzQ.encode(A).byteLength;
                let Q = A.length;
                for (let B = Q - 1; B >= 0; B--) {
                    let G = A.charCodeAt(B);
                    if (G > 127 && G <= 2047) Q++;
                    else if (G > 2047 && G <= 65535) Q += 2;
                    if (G >= 56320 && G <= 57343) B--
                }
                return Q
            } else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            throw Error(`Body Length computation failed for ${A}`)
        };
    na4.calculateBodyLength = ia4
});
