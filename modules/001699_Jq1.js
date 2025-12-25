function Jq1(A, Q, B) {
    let G, Z, Y, J, X;
    if (Q) {
        J = Q.offset, X = J + Q.length, Y = J;
        while (Y > 0 && !mzA(A, Y - 1)) Y--;
        let R = X;
        while (R < A.length && !mzA(A, R)) R++;
        Z = A.substring(Y, R), G = vB4(Z, B)
    } else Z = A, G = 0, Y = 0, J = 0, X = A.length;
    let I = kB4(B, A),
        W = qBQ.includes(I),
        K = 0,
        V = 0,
        H;
    if (B.insertSpaces) H = iq[B.tabSize || 4] ?? Q5A(iq[1], B.tabSize || 4);
    else H = "\t";
    let D = H === "\t" ? "\t" : " ",
        F = uzA(Z, !1),
        E = !1;

    function z() {
        if (K > 1) return Q5A(I, K) + Q5A(H, G + V);
        let R = H.length * (G + V);
        if (!W || R > Yq1[D][I].length) return I + Q5A(H, G + V);
        if (R <= 0) return I;
        return Yq1[D][I][R]
    }

    function $() {
        let R = F.scan();
        K = 0;
        while (R === 15 || R === 14) {
            if (R === 14 && B.keepLines) K += 1;
            else if (R === 14) K = 1;
            R = F.scan()
        }
        return E = R === 16 || F.getTokenError() !== 0, R
    }
    let L = [];

    function N(R, j, P) {
        if (!E && (!Q || j < X && P > J) && A.substring(j, P) !== R) L.push({
            offset: j,
            length: P - j,
            content: R
        })
    }
    let M = $();
    if (B.keepLines && K > 0) N(Q5A(I, K), 0, 0);
    if (M !== 17) {
        let R = F.getTokenOffset() + Y,
            j = H.length * G < 20 && B.insertSpaces ? iq[H.length * G] : Q5A(H, G);
        N(j, Y, R)
    }
    while (M !== 17) {
        let R = F.getTokenOffset() + F.getTokenLength() + Y,
            j = $(),
            P = "",
            b = !1;
        while (K === 0 && (j === 12 || j === 13)) {
            let u = F.getTokenOffset() + Y;
            N(iq[1], R, u), R = F.getTokenOffset() + F.getTokenLength() + Y, b = j === 12, P = b ? z() : "", j = $()
        }
        if (j === 2) {
            if (M !== 1) V--;
            if (B.keepLines && K > 0 || !B.keepLines && M !== 1) P = z();
            else if (B.keepLines) P = iq[1]
        } else if (j === 4) {
            if (M !== 3) V--;
            if (B.keepLines && K > 0 || !B.keepLines && M !== 3) P = z();
            else if (B.keepLines) P = iq[1]
        } else {
            switch (M) {
                case 3:
                case 1:
                    if (V++, B.keepLines && K > 0 || !B.keepLines) P = z();
                    else P = iq[1];
                    break;
                case 5:
                    if (B.keepLines && K > 0 || !B.keepLines) P = z();
                    else P = iq[1];
                    break;
                case 12:
                    P = z();
                    break;
                case 13:
                    if (K > 0) P = z();
                    else if (!b) P = iq[1];
                    break;
                case 6:
                    if (B.keepLines && K > 0) P = z();
                    else if (!b) P = iq[1];
                    break;
                case 10:
                    if (B.keepLines && K > 0) P = z();
                    else if (j === 6 && !b) P = "";
                    break;
                case 7:
                case 8:
                case 9:
                case 11:
                case 2:
                case 4:
                    if (B.keepLines && K > 0) P = z();
                    else if ((j === 12 || j === 13) && !b) P = iq[1];
                    else if (j !== 5 && j !== 17) E = !0;
                    break;
                case 16:
                    E = !0;
                    break
            }
            if (K > 0 && (j === 12 || j === 13)) P = z()
        }
        if (j === 17)
            if (B.keepLines && K > 0) P = z();
            else P = B.insertFinalNewline ? I : "";
        let S = F.getTokenOffset() + Y;
        N(P, R, S), M = j
    }
    return L
}

