function DvB(A = {}) {
    var Q, B, G, Z, Y, J, X;
    let I = (B = (Q = A.expectedContentTypes) === null || Q === void 0 ? void 0 : Q.json) !== null && B !== void 0 ? B : wU3,
        W = (Z = (G = A.expectedContentTypes) === null || G === void 0 ? void 0 : G.xml) !== null && Z !== void 0 ? Z : qU3,
        K = A.parseXML,
        V = A.serializerOptions,
        H = {
            xml: {
                rootName: (Y = V === null || V === void 0 ? void 0 : V.xml.rootName) !== null && Y !== void 0 ? Y : "",
                includeRoot: (J = V === null || V === void 0 ? void 0 : V.xml.includeRoot) !== null && J !== void 0 ? J : !1,
                xmlCharKey: (X = V === null || V === void 0 ? void 0 : V.xml.xmlCharKey) !== null && X !== void 0 ? X : mQ1
            }
        };
    return {
        name: NU3,
        async sendRequest(D, F) {
            let E = await F(D);
            return MU3(I, W, E, H, K)
        }
    }
}

