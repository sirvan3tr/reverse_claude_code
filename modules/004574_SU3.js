function SU3(A, Q, B, G = function() {
    throw Error("XML serialization unsupported!")
}) {
    var Z, Y, J, X, I;
    let W = (Z = Q.options) === null || Z === void 0 ? void 0 : Z.serializerOptions,
        K = {
            xml: {
                rootName: (Y = W === null || W === void 0 ? void 0 : W.xml.rootName) !== null && Y !== void 0 ? Y : "",
                includeRoot: (J = W === null || W === void 0 ? void 0 : W.xml.includeRoot) !== null && J !== void 0 ? J : !1,
                xmlCharKey: (X = W === null || W === void 0 ? void 0 : W.xml.xmlCharKey) !== null && X !== void 0 ? X : mQ1
            }
        },
        V = K.xml.xmlCharKey;
    if (B.requestBody && B.requestBody.mapper) {
        A.body = Sn(Q, B.requestBody);
        let H = B.requestBody.mapper,
            {
                required: D,
                serializedName: F,
                xmlName: E,
                xmlElementName: z,
                xmlNamespace: $,
                xmlNamespacePrefix: L,
                nullable: N
            } = H,
            M = H.type.name;
        try {
            if (A.body !== void 0 && A.body !== null || N && A.body === null || D) {
                let R = uv(B.requestBody);
                A.body = B.serializer.serialize(H, A.body, R, K);
                let j = M === Xu.Stream;
                if (B.isXML) {
                    let P = L ? `xmlns:${L}` : "xmlns",
                        b = xU3($, P, M, A.body, K);
                    if (M === Xu.Sequence) A.body = G(yU3(b, z || E || F, P, $), {
                        rootName: E || F,
                        xmlCharKey: V
                    });
                    else if (!j) A.body = G(b, {
                        rootName: E || F,
                        xmlCharKey: V
                    })
                } else if (M === Xu.String && (((I = B.contentType) === null || I === void 0 ? void 0 : I.match("text/plain")) || B.mediaType === "text")) return;
                else if (!j) A.body = JSON.stringify(A.body)
            }
        } catch (R) {
            throw Error(`Error "${R.message}" occurred in serializing the payload - ${JSON.stringify(F,void 0,"  ")}.`)
        }
    } else if (B.formDataParameters && B.formDataParameters.length > 0) {
        A.formData = {};
        for (let H of B.formDataParameters) {
            let D = Sn(Q, H);
            if (D !== void 0 && D !== null) {
                let F = H.mapper.serializedName || uv(H);
                A.formData[F] = B.serializer.serialize(H.mapper, D, uv(H), K)
            }
        }
    }
}

