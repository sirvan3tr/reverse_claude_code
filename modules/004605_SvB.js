function SvB(A) {
    if (typeof A.expires_on === "number") return A.expires_on * 1000;
    if (typeof A.expires_on === "string") {
        let Q = +A.expires_on;
        if (!isNaN(Q)) return Q * 1000;
        let B = Date.parse(A.expires_on);
        if (!isNaN(B)) return B
    }
    if (typeof A.expires_in === "number") return Date.now() + A.expires_in * 1000;
    throw Error(`Failed to parse token expiration from body. expires_in="${A.expires_in}", expires_on="${A.expires_on}"`)
}

