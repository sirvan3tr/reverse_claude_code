function yj3(A) {
    var Q;
    if (!wMA(A)) throw Error(`${Tu}: Multiple scopes are not supported.`);
    let G = new URL(xj3, (Q = process.env.AZURE_POD_IDENTITY_AUTHORITY_HOST) !== null && Q !== void 0 ? Q : Sj3),
        Z = {
            Accept: "application/json"
        };
    return {
        url: `${G}`,
        method: "GET",
        headers: s0A(Z)
    }
}
