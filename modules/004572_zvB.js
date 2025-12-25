function zvB(A = {}) {
    let Q = A.stringifyXML;
    return {
        name: TU3,
        async sendRequest(B, G) {
            let Z = Ku(B),
                Y = Z === null || Z === void 0 ? void 0 : Z.operationSpec,
                J = Z === null || Z === void 0 ? void 0 : Z.operationArguments;
            if (Y && J) PU3(B, J, Y), SU3(B, J, Y, Q);
            return G(B)
        }
    }
}

