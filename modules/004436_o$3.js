function o$3(A) {
    if (A.length > n$3) throw Error(`Multipart boundary "${A}" exceeds maximum length of 70 characters`);
    if (Array.from(A).some((Q) => !a$3.has(Q))) throw Error(`Multipart boundary "${A}" contains invalid characters`)
}

