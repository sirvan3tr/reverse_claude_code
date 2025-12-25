var Z63 = (A) => {
        let Q = 0,
            B = [];
        while (Q < A.length) {
            let G = A[Q];
            if (G === "\\") {
                Q++;
                continue
            }
            if (G === "{") {
                B.push({
                    type: "brace",
                    value: "{"
                }), Q++;
                continue
            }
            if (G === "}") {
                B.push({
                    type: "brace",
                    value: "}"
                }), Q++;
                continue
            }
            if (G === "[") {
                B.push({
                    type: "paren",
                    value: "["
                }), Q++;
                continue
            }
            if (G === "]") {
                B.push({
                    type: "paren",
                    value: "]"
                }), Q++;
                continue
            }
            if (G === ":") {
                B.push({
                    type: "separator",
                    value: ":"
                }), Q++;
                continue
            }
            if (G === ",") {
                B.push({
                    type: "delimiter",
                    value: ","
                }), Q++;
                continue
            }
            if (G === '"') {
                let X = "",
                    I = !1;
                G = A[++Q];
                while (G !== '"') {
                    if (Q === A.length) {
                        I = !0;
                        break
                    }
                    if (G === "\\") {
                        if (Q++, Q === A.length) {
                            I = !0;
                            break
                        }
                        X += G + A[Q], G = A[++Q]
                    } else X += G, G = A[++Q]
                }
                if (G = A[++Q], !I) B.push({
                    type: "string",
                    value: X
                });
                continue
            }
            if (G && /\s/.test(G)) {
                Q++;
                continue
            }
            let Y = /[0-9]/;
            if (G && Y.test(G) || G === "-" || G === ".") {
                let X = "";
                if (G === "-") X += G, G = A[++Q];
                while (G && Y.test(G) || G === ".") X += G, G = A[++Q];
                B.push({
                    type: "number",
                    value: X
                });
                continue
            }
            let J = /[a-z]/i;
            if (G && J.test(G)) {
                let X = "";
                while (G && J.test(G)) {
                    if (Q === A.length) break;
                    X += G, G = A[++Q]
                }
                if (X == "true" || X == "false" || X === "null") B.push({
                    type: "name",
                    value: X
                });
                else {
                    Q++;
                    continue
                }
                continue
            }
            Q++
        }
        return B
    },
    DJA = (A) => {
        if (A.length === 0) return A;
        let Q = A[A.length - 1];
        switch (Q.type) {
            case "separator":
                return A = A.slice(0, A.length - 1), DJA(A);
                break;
            case "number":
                let B = Q.value[Q.value.length - 1];
                if (B === "." || B === "-") return A = A.slice(0, A.length - 1), DJA(A);
            case "string":
                let G = A[A.length - 2];
                if (G?.type === "delimiter") return A = A.slice(0, A.length - 1), DJA(A);
                else if (G?.type === "brace" && G.value === "{") return A = A.slice(0, A.length - 1), DJA(A);
                break;
            case "delimiter":
                return A = A.slice(0, A.length - 1), DJA(A);
                break
        }
        return A
    },
    Y63 = (A) => {
        let Q = [];
        if (A.map((B) => {
                if (B.type === "brace")
                    if (B.value === "{") Q.push("}");
                    else Q.splice(Q.lastIndexOf("}"), 1);
                if (B.type === "paren")
                    if (B.value === "[") Q.push("]");
                    else Q.splice(Q.lastIndexOf("]"), 1)
            }), Q.length > 0) Q.reverse().map((B) => {
            if (B === "}") A.push({
                type: "brace",
                value: "}"
            });
            else if (B === "]") A.push({
                type: "paren",
                value: "]"
            })
        });
        return A
    },
    J63 = (A) => {
        let Q = "";
        return A.map((B) => {
            switch (B.type) {
                case "string":
                    Q += '"' + B.value + '"';
                    break;
                default:
                    Q += B.value;
                    break
            }
        }), Q
    },
    aA1 = (A) => JSON.parse(J63(Y63(DJA(Z63(A)))));
