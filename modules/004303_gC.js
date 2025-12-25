function gC(A, Q, B = [], G) {
    var Z;
    let Y;
    if (process.env.AZURE_IDENTITY_DISABLE_MULTITENANTAUTH) Y = A;
    else if (A === "adfs") Y = A;
    else Y = (Z = Q === null || Q === void 0 ? void 0 : Q.tenantId) !== null && Z !== void 0 ? Z : A;
    if (A && Y !== A && !B.includes("*") && !B.some((J) => J.localeCompare(Y) === 0)) {
        let J = oC3(Y);
        throw G === null || G === void 0 || G.info(J), new F4(J)
    }
    return Y
}
