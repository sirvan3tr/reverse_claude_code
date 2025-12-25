function uxB(A) {
    let Q;
    try {
        Q = new URL(A.host)
    } catch (B) {
        throw Error(`Expecting a valid host string in proxy settings, but found "${A.host}".`)
    }
    if (Q.port = String(A.port), A.username) Q.username = A.username;
    if (A.password) Q.password = A.password;
    return Q
}

