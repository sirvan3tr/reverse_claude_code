function uzA(A, Q = !1) {
    let B = A.length,
        G = 0,
        Z = "",
        Y = 0,
        J = 16,
        X = 0,
        I = 0,
        W = 0,
        K = 0,
        V = 0;

    function H(N, M) {
        let R = 0,
            j = 0;
        while (R < N || !M) {
            let P = A.charCodeAt(G);
            if (P >= 48 && P <= 57) j = j * 16 + P - 48;
            else if (P >= 65 && P <= 70) j = j * 16 + P - 65 + 10;
            else if (P >= 97 && P <= 102) j = j * 16 + P - 97 + 10;
            else break;
            G++, R++
        }
        if (R < N) j = -1;
        return j
    }

    function D(N) {
        G = N, Z = "", Y = 0, J = 16, V = 0
    }

    function F() {
        let N = G;
        if (A.charCodeAt(G) === 48) G++;
        else {
            G++;
            while (G < A.length && A5A(A.charCodeAt(G))) G++
        }
        if (G < A.length && A.charCodeAt(G) === 46)
            if (G++, G < A.length && A5A(A.charCodeAt(G))) {
                G++;
                while (G < A.length && A5A(A.charCodeAt(G))) G++
            } else return V = 3, A.substring(N, G);
        let M = G;
        if (G < A.length && (A.charCodeAt(G) === 69 || A.charCodeAt(G) === 101)) {
            if (G++, G < A.length && A.charCodeAt(G) === 43 || A.charCodeAt(G) === 45) G++;
            if (G < A.length && A5A(A.charCodeAt(G))) {
                G++;
                while (G < A.length && A5A(A.charCodeAt(G))) G++;
                M = G
            } else V = 3
        }
        return A.substring(N, M)
    }

    function E() {
        let N = "",
            M = G;
        while (!0) {
            if (G >= B) {
                N += A.substring(M, G), V = 2;
                break
            }
            let R = A.charCodeAt(G);
            if (R === 34) {
                N += A.substring(M, G), G++;
                break
            }
            if (R === 92) {
                if (N += A.substring(M, G), G++, G >= B) {
                    V = 2;
                    break
                }
                switch (A.charCodeAt(G++)) {
                    case 34:
                        N += '"';
                        break;
                    case 92:
                        N += "\\";
                        break;
                    case 47:
                        N += "/";
                        break;
                    case 98:
                        N += "\b";
                        break;
                    case 102:
                        N += "\f";
                        break;
                    case 110:
                        N += `
`;
                        break;
                    case 114:
                        N += "\r";
                        break;
                    case 116:
                        N += "\t";
                        break;
                    case 117:
                        let P = H(4, !0);
                        if (P >= 0) N += String.fromCharCode(P);
                        else V = 4;
                        break;
                    default:
                        V = 5
                }
                M = G;
                continue
            }
            if (R >= 0 && R <= 31)
                if (gzA(R)) {
                    N += A.substring(M, G), V = 2;
                    break
                } else V = 6;
            G++
        }
        return N
    }

    function z() {
        if (Z = "", V = 0, Y = G, I = X, K = W, G >= B) return Y = B, J = 17;
        let N = A.charCodeAt(G);
        if (Zq1(N)) {
            do G++, Z += String.fromCharCode(N), N = A.charCodeAt(G); while (Zq1(N));
            return J = 15
        }
        if (gzA(N)) {
            if (G++, Z += String.fromCharCode(N), N === 13 && A.charCodeAt(G) === 10) G++, Z += `
`;
            return X++, W = G, J = 14
        }
        switch (N) {
            case 123:
                return G++, J = 1;
            case 125:
                return G++, J = 2;
            case 91:
                return G++, J = 3;
            case 93:
                return G++, J = 4;
            case 58:
                return G++, J = 6;
            case 44:
                return G++, J = 5;
            case 34:
                return G++, Z = E(), J = 10;
            case 47:
                let M = G - 1;
                if (A.charCodeAt(G + 1) === 47) {
                    G += 2;
                    while (G < B) {
                        if (gzA(A.charCodeAt(G))) break;
                        G++
                    }
                    return Z = A.substring(M, G), J = 12
                }
                if (A.charCodeAt(G + 1) === 42) {
                    G += 2;
                    let R = B - 1,
                        j = !1;
                    while (G < R) {
                        let P = A.charCodeAt(G);
                        if (P === 42 && A.charCodeAt(G + 1) === 47) {
                            G += 2, j = !0;
                            break
                        }
                        if (G++, gzA(P)) {
                            if (P === 13 && A.charCodeAt(G) === 10) G++;
                            X++, W = G
                        }
                    }
                    if (!j) G++, V = 1;
                    return Z = A.substring(M, G), J = 13
                }
                return Z += String.fromCharCode(N), G++, J = 16;
            case 45:
                if (Z += String.fromCharCode(N), G++, G === B || !A5A(A.charCodeAt(G))) return J = 16;
            case 48:
            case 49:
            case 50:
            case 51:
            case 52:
            case 53:
            case 54:
            case 55:
            case 56:
            case 57:
                return Z += F(), J = 11;
            default:
                while (G < B && $(N)) G++, N = A.charCodeAt(G);
                if (Y !== G) {
                    switch (Z = A.substring(Y, G), Z) {
                        case "true":
                            return J = 8;
                        case "false":
                            return J = 9;
                        case "null":
                            return J = 7
                    }
                    return J = 16
                }
                return Z += String.fromCharCode(N), G++, J = 16
        }
    }

    function $(N) {
        if (Zq1(N) || gzA(N)) return !1;
        switch (N) {
            case 125:
            case 93:
            case 123:
            case 91:
            case 34:
            case 58:
            case 44:
            case 47:
                return !1
        }
        return !0
    }

    function L() {
        let N;
        do N = z(); while (N >= 12 && N <= 15);
        return N
    }
    return {
        setPosition: D,
        getPosition: () => G,
        scan: Q ? L : z,
        getToken: () => J,
        getTokenValue: () => Z,
        getTokenOffset: () => Y,
        getTokenLength: () => G - Y,
        getTokenStartLine: () => I,
        getTokenStartCharacter: () => Y - K,
        getTokenError: () => V
    }
}

