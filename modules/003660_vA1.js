function vA1(A) {
    let Q = A.slice(0, 100);
    return Buffer.from(Q).toString("base64")
}

