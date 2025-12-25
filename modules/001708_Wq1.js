function Wq1(A, Q, B = dzA.DEFAULT) {
    let G = uzA(A, !1),
        Z = [];

    function Y(s) {
        return s ? () => s(G.getTokenOffset(), G.getTokenLength(), G.getTokenStartLine(), G.getTokenStartCharacter()) : () => !0
    }

    function J(s) {
        return s ? () => s(G.getTokenOffset(), G.getTokenLength(), G.getTokenStartLine(), G.getTokenStartCharacter(), () => Z.slice()) : () => !0
    }

    function X(s) {
        return s ? (c) => s(c, G.getTokenOffset(), G.getTokenLength(), G.getTokenStartLine(), G.getTokenStartCharacter()) : () => !0
    }

    function I(s) {
        return s ? (c) => s(c, G.getTokenOffset(), G.getTokenLength(), G.getTokenStartLine(), G.getTokenStartCharacter(), () => Z.slice()) : () => !0
    }
    let W = J(Q.onObjectBegin),
        K = I(Q.onObjectProperty),
        V = Y(Q.onObjectEnd),
        H = J(Q.onArrayBegin),
        D = Y(Q.onArrayEnd),
        F = I(Q.onLiteralValue),
        E = X(Q.onSeparator),
        z = Y(Q.onComment),
        $ = X(Q.onError),
        L = B && B.disallowComments,
        N = B && B.allowTrailingComma;

    function M() {
        while (!0) {
            let s = G.scan();
            switch (G.getTokenError()) {
                case 4:
                    R(14);
                    break;
                case 5:
                    R(15);
                    break;
                case 3:
                    R(13);
                    break;
                case 1:
                    if (!L) R(11);
                    break;
                case 2:
                    R(12);
                    break;
                case 6:
                    R(16);
                    break
            }
            switch (s) {
                case 12:
                case 13:
                    if (L) R(10);
                    else z();
                    break;
                case 16:
                    R(1);
                    break;
                case 15:
                case 14:
                    break;
                default:
                    return s
            }
        }
    }

    function R(s, c = [], v = []) {
        if ($(s), c.length + v.length > 0) {
            let d = G.getToken();
            while (d !== 17) {
                if (c.indexOf(d) !== -1) {
                    M();
                    break
                } else if (v.indexOf(d) !== -1) break;
                d = M()
            }
        }
    }

    function j(s) {
        let c = G.getTokenValue();
        if (s) F(c);
        else K(c), Z.push(c);
        return M(), !0
    }

    function P() {
        switch (G.getToken()) {
            case 11:
                let s = G.getTokenValue(),
                    c = Number(s);
                if (isNaN(c)) R(2), c = 0;
                F(c);
                break;
            case 7:
                F(null);
                break;
            case 8:
                F(!0);
                break;
            case 9:
                F(!1);
                break;
            default:
                return !1
        }
        return M(), !0
    }

    function b() {
        if (G.getToken() !== 10) return R(3, [], [2, 5]), !1;
        if (j(!1), G.getToken() === 6) {
            if (E(":"), M(), !g()) R(4, [], [2, 5])
        } else R(5, [], [2, 5]);
        return Z.pop(), !0
    }

    function S() {
        W(), M();
        let s = !1;
        while (G.getToken() !== 2 && G.getToken() !== 17) {
            if (G.getToken() === 5) {
                if (!s) R(4, [], []);
                if (E(","), M(), G.getToken() === 2 && N) break
            } else if (s) R(6, [], []);
            if (!b()) R(4, [], [2, 5]);
            s = !0
        }
        if (V(), G.getToken() !== 2) R(7, [2], []);
        else M();
        return !0
    }

    function u() {
        H(), M();
        let s = !0,
            c = !1;
        while (G.getToken() !== 4 && G.getToken() !== 17) {
            if (G.getToken() === 5) {
                if (!c) R(4, [], []);
                if (E(","), M(), G.getToken() === 4 && N) break
            } else if (c) R(6, [], []);
            if (s) Z.push(0), s = !1;
            else Z[Z.length - 1]++;
            if (!g()) R(4, [], [4, 5]);
            c = !0
        }
        if (D(), !s) Z.pop();
        if (G.getToken() !== 4) R(8, [4], []);
        else M();
        return !0
    }

    function g() {
        switch (G.getToken()) {
            case 3:
                return u();
            case 1:
                return S();
            case 10:
                return j(!0);
            default:
                return P()
        }
    }
    if (M(), G.getToken() === 17) {
        if (B.allowEmptyContent) return !0;
        return R(4, [], []), !1
    }
    if (!g()) return R(4, [], []), !1;
    if (G.getToken() !== 17) R(9, [], []);
    return !0
}

