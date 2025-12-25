var v50 = U((Ce3) => {
    var ka = W31();

    function Ie3(A) {
        var Q = ka.spaceIndex(A),
            B;
        if (Q === -1) B = A.slice(1, -1);
        else B = A.slice(1, Q + 1);
        if (B = ka.trim(B).toLowerCase(), B.slice(0, 1) === "/") B = B.slice(1);
        if (B.slice(-1) === "/") B = B.slice(0, -1);
        return B
    }

    function We3(A) {
        return A.slice(0, 2) === "</"
    }

    function Ke3(A, Q, B) {
        var G = "",
            Z = 0,
            Y = !1,
            J = !1,
            X = 0,
            I = A.length,
            W = "",
            K = "";
        A: for (X = 0; X < I; X++) {
            var V = A.charAt(X);
            if (Y === !1) {
                if (V === "<") {
                    Y = X;
                    continue
                }
            } else if (J === !1) {
                if (V === "<") {
                    G += B(A.slice(Z, X)), Y = X, Z = X;
                    continue
                }
                if (V === ">" || X === I - 1) {
                    G += B(A.slice(Z, Y)), K = A.slice(Y, X + 1), W = Ie3(K), G += Q(Y, G.length, W, K, We3(K)), Z = X + 1, Y = !1;
                    continue
                }
                if (V === '"' || V === "'") {
                    var H = 1,
                        D = A.charAt(X - H);
                    while (D.trim() === "" || D === "=") {
                        if (D === "=") {
                            J = V;
                            continue A
                        }
                        D = A.charAt(X - ++H)
                    }
                }
            } else if (V === J) {
                J = !1;
                continue
            }
        }
        if (Z < I) G += B(A.substr(Z));
        return G
    }
    var Ve3 = /[^a-zA-Z0-9\\_:.-]/gim;

    function He3(A, Q) {
        var B = 0,
            G = 0,
            Z = [],
            Y = !1,
            J = A.length;

        function X(H, D) {
            if (H = ka.trim(H), H = H.replace(Ve3, "").toLowerCase(), H.length < 1) return;
            var F = Q(H, D || "");
            if (F) Z.push(F)
        }
        for (var I = 0; I < J; I++) {
            var W = A.charAt(I),
                K, V;
            if (Y === !1 && W === "=") {
                Y = A.slice(B, I), B = I + 1, G = A.charAt(B) === '"' || A.charAt(B) === "'" ? B : Fe3(A, I + 1);
                continue
            }
            if (Y !== !1) {
                if (I === G)
                    if (V = A.indexOf(W, I + 1), V === -1) break;
                    else {
                        K = ka.trim(A.slice(G + 1, V)), X(Y, K), Y = !1, I = V, B = I + 1;
                        continue
                    }
            }
            if (/\s|\n|\t/.test(W))
                if (A = A.replace(/\s|\n|\t/g, " "), Y === !1)
                    if (V = De3(A, I), V === -1) {
                        K = ka.trim(A.slice(B, I)), X(K), Y = !1, B = I + 1;
                        continue
                    } else {
                        I = V - 1;
                        continue
                    }
            else if (V = Ee3(A, I - 1), V === -1) {
                K = ka.trim(A.slice(B, I)), K = O02(K), X(Y, K), Y = !1, B = I + 1;
                continue
            } else continue
        }
        if (B < A.length)
            if (Y === !1) X(A.slice(B));
            else X(Y, O02(ka.trim(A.slice(B))));
        return ka.trim(Z.join(" "))
    }

    function De3(A, Q) {
        for (; Q < A.length; Q++) {
            var B = A[Q];
            if (B === " ") continue;
            if (B === "=") return Q;
            return -1
        }
    }

    function Fe3(A, Q) {
        for (; Q < A.length; Q++) {
            var B = A[Q];
            if (B === " ") continue;
            if (B === "'" || B === '"') return Q;
            return -1
        }
    }

    function Ee3(A, Q) {
        for (; Q > 0; Q--) {
            var B = A[Q];
            if (B === " ") continue;
            if (B === "=") return Q;
            return -1
        }
    }

    function ze3(A) {
        if (A[0] === '"' && A[A.length - 1] === '"' || A[0] === "'" && A[A.length - 1] === "'") return !0;
        else return !1
    }

    function O02(A) {
        if (ze3(A)) return A.substr(1, A.length - 2);
        else return A
    }
    Ce3.parseTag = Ke3;
    Ce3.parseAttr = He3
});
