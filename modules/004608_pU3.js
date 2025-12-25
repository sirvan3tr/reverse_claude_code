function pU3(A) {
    let Q = A === null || A === void 0 ? void 0 : A.authorityHost;
    if (GB1) Q = Q !== null && Q !== void 0 ? Q : process.env.AZURE_AUTHORITY_HOST;
    return Q !== null && Q !== void 0 ? Q : BMA
}
