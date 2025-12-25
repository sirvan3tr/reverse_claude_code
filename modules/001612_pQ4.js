var pQ4, kzA, xc = `\r
`,
    cQ4, lQ4 = 2,
    iQ4 = (A, Q, B) => {
        let {
            tag: G = "form-data-boundary",
            size: Z = 25,
            boundary: Y = G + "-" + x7.generateString(Z, pQ4)
        } = B || {};
        if (!o1.isFormData(A)) throw TypeError("FormData instance required");
        if (Y.length < 1 || Y.length > 70) throw Error("boundary must be 10-70 characters long");
        let J = kzA.encode("--" + Y + xc),
            X = kzA.encode("--" + Y + "--" + xc + xc),
            I = X.byteLength,
            W = Array.from(A.entries()).map(([V, H]) => {
                let D = new UQQ(V, H);
                return I += D.size, D
            });
        I += J.byteLength * W.length, I = o1.toFiniteNumber(I);
        let K = {
            "Content-Type": `multipart/form-data; boundary=${Y}`
        };
        if (Number.isFinite(I)) K["Content-Length"] = I;
        return Q && Q(K), dQ4.from(async function*() {
            for (let V of W) yield J, yield* V.encode();
            yield X
        }())
    },
    wQQ;
