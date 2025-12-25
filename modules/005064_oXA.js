function oXA(A, Q, B) {
    let G = (Z) => {
        return Q_A.getToken.info(Z), new Ju({
            scopes: Array.isArray(A) ? A : [A],
            getTokenOptions: B,
            message: Z
        })
    };
    if (!Q) throw G("No response");
    if (!Q.expiresOn) throw G('Response had no "expiresOn" property.');
    if (!Q.accessToken) throw G('Response had no "accessToken" property.')
}

