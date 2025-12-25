function LX7(A) {
    let Q = 0,
        B = 0;
    for (let G = 0; G < A.length; G++)
        if (A[G] === `
`)
            if (G > 0 && A[G - 1] === "\r") Q++;
            else B++;
    return Q > B ? "CRLF" : "LF"
}

