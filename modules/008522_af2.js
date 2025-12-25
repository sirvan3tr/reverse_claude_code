var af2 = U((if2) => {
    Object.defineProperty(if2, "__esModule", {
        value: !0
    });
    if2.hyphenate = if2.parse = void 0;

    function Rc5(A) {
        let Q = [],
            B = 0,
            G = 0,
            Z = 0,
            Y = 0,
            J = 0,
            X = null;
        while (B < A.length) switch (A.charCodeAt(B++)) {
            case 40:
                G++;
                break;
            case 41:
                G--;
                break;
            case 39:
                if (Z === 0) Z = 39;
                else if (Z === 39 && A.charCodeAt(B - 1) !== 92) Z = 0;
                break;
            case 34:
                if (Z === 0) Z = 34;
                else if (Z === 34 && A.charCodeAt(B - 1) !== 92) Z = 0;
                break;
            case 58:
                if (!X && G === 0 && Z === 0) X = lf2(A.substring(J, B - 1).trim()), Y = B;
                break;
            case 59:
                if (X && Y > 0 && G === 0 && Z === 0) {
                    let W = A.substring(Y, B - 1).trim();
                    Q.push(X, W), J = B, Y = 0, X = null
                }
                break
        }
        if (X && Y) {
            let I = A.slice(Y).trim();
            Q.push(X, I)
        }
        return Q
    }
    if2.parse = Rc5;

    function lf2(A) {
        return A.replace(/[a-z][A-Z]/g, (Q) => {
            return Q.charAt(0) + "-" + Q.charAt(1)
        }).toLowerCase()
    }
    if2.hyphenate = lf2
});
