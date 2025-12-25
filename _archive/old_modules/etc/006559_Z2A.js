var Z2A = U((h8Z, k92) => {
    var X51 = d8();
    U7();
    var v92 = k92.exports = X51.pem = X51.pem || {};
    v92.encode = function(A, Q) {
        Q = Q || {};
        var B = "-----BEGIN " + A.type + `-----\r
`,
            G;
        if (A.procType) G = {
            name: "Proc-Type",
            values: [String(A.procType.version), A.procType.type]
        }, B += J51(G);
        if (A.contentDomain) G = {
            name: "Content-Domain",
            values: [A.contentDomain]
        }, B += J51(G);
        if (A.dekInfo) {
            if (G = {
                    name: "DEK-Info",
                    values: [A.dekInfo.algorithm]
                }, A.dekInfo.parameters) G.values.push(A.dekInfo.parameters);
            B += J51(G)
        }
        if (A.headers)
            for (var Z = 0; Z < A.headers.length; ++Z) B += J51(A.headers[Z]);
        if (A.procType) B += `\r
`;
        return B += X51.util.encode64(A.body, Q.maxline || 64) + `\r
`, B += "-----END " + A.type + `-----\r
`, B
    };
    v92.decode = function(A) {
        var Q = [],
            B = /\s*-----BEGIN ([A-Z0-9- ]+)-----\r?\n?([\x21-\x7e\s]+?(?:\r?\n\r?\n))?([:A-Za-z0-9+\/=\s]+?)-----END \1-----/g,
            G = /([\x21-\x7e]+):\s*([\x21-\x7e\s^:]+)/,
            Z = /\r?\n/,
            Y;
        while (!0) {
            if (Y = B.exec(A), !Y) break;
            var J = Y[1];
            if (J === "NEW CERTIFICATE REQUEST") J = "CERTIFICATE REQUEST";
            var X = {
                type: J,
                procType: null,
                contentDomain: null,
                dekInfo: null,
                headers: [],
                body: X51.util.decode64(Y[3])
            };
            if (Q.push(X), !Y[2]) continue;
            var I = Y[2].split(Z),
                W = 0;
            while (Y && W < I.length) {
                var K = I[W].replace(/\s+$/, "");
                for (var V = W + 1; V < I.length; ++V) {
                    var H = I[V];
                    if (!/\s/.test(H[0])) break;
                    K += H, W = V
                }
                if (Y = K.match(G), Y) {
                    var D = {
                            name: Y[1],
                            values: []
                        },
                        F = Y[2].split(",");
                    for (var E = 0; E < F.length; ++E) D.values.push(DB5(F[E]));
                    if (!X.procType) {
                        if (D.name !== "Proc-Type") throw Error('Invalid PEM formatted message. The first encapsulated header must be "Proc-Type".');
                        else if (D.values.length !== 2) throw Error('Invalid PEM formatted message. The "Proc-Type" header must have two subfields.');
                        X.procType = {
                            version: F[0],
                            type: F[1]
                        }
                    } else if (!X.contentDomain && D.name === "Content-Domain") X.contentDomain = F[0] || "";
                    else if (!X.dekInfo && D.name === "DEK-Info") {
                        if (D.values.length === 0) throw Error('Invalid PEM formatted message. The "DEK-Info" header must have at least one subfield.');
                        X.dekInfo = {
                            algorithm: F[0],
                            parameters: F[1] || null
                        }
                    } else X.headers.push(D)
                }++W
            }
            if (X.procType === "ENCRYPTED" && !X.dekInfo) throw Error('Invalid PEM formatted message. The "DEK-Info" header must be present if "Proc-Type" is "ENCRYPTED".')
        }
        if (Q.length === 0) throw Error("Invalid PEM formatted message.");
        return Q
    };

    function J51(A) {
        var Q = A.name + ": ",
            B = [],
            G = function(I, W) {
                return " " + W
            };
        for (var Z = 0; Z < A.values.length; ++Z) B.push(A.values[Z].replace(/^(\S+\r\n)/, G));
        Q += B.join(",") + `\r
`;
        var Y = 0,
            J = -1;
        for (var Z = 0; Z < Q.length; ++Z, ++Y)
            if (Y > 65 && J !== -1) {
                var X = Q[J];
                if (X === ",") ++J, Q = Q.substr(0, J) + `\r
 ` + Q.substr(J);
                else Q = Q.substr(0, J) + `\r
` + X + Q.substr(J + 1);
                Y = Z - J - 1, J = -1, ++Z
            } else if (Q[Z] === " " || Q[Z] === "\t" || Q[Z] === ",") J = Z;
        return Q
    }

    function DB5(A) {
        return A.replace(/^\s+/, "")
    }
});
