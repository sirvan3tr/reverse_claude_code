function WJ7(A, Q, B, G, Z, Y, J) {
    let X = (I) => typeof I === "string" && /^\d+$/.test(I.trim());
    if (sV(A, ">") || sV(A, ">>")) {
        let I = A.op;
        if (X(Q)) {
            if (B === "!" && T_(G)) return WM0(Q.trim(), I, G, Y, J, 2);
            if (sV(B, "|") && T_(G)) return WM0(Q.trim(), I, G, Y, J, 2);
            return WM0(Q.trim(), I, B, Y, J, 1)
        }
        if (sV(B, "|") && T_(G)) return Y.push({
            target: G,
            operator: I
        }), {
            skip: 2
        };
        if (B === "!" && T_(G)) return Y.push({
            target: G,
            operator: I
        }), {
            skip: 2
        };
        if (typeof B === "string" && B.startsWith("!") && B.length > 1 && B[1] !== "!" && B[1] !== "-" && B[1] !== "?" && !/^!\d/.test(B)) return Y.push({
            target: B,
            operator: I
        }), {
            skip: 1
        };
        if (sV(B, "&")) {
            if (G === "!" && T_(Z)) return Y.push({
                target: Z,
                operator: I
            }), {
                skip: 3
            };
            if (sV(G, "|") && T_(Z)) return Y.push({
                target: Z,
                operator: I
            }), {
                skip: 3
            };
            if (T_(G)) return Y.push({
                target: G,
                operator: I
            }), {
                skip: 2
            }
        }
        if (T_(B)) return Y.push({
            target: B,
            operator: I
        }), {
            skip: 1
        }
    }
    if (sV(A, ">&")) {
        if (X(Q) && X(B)) return {
            skip: 0
        };
        if (sV(B, "|") && T_(G)) return Y.push({
            target: G,
            operator: ">"
        }), {
            skip: 2
        };
        if (B === "!" && T_(G)) return Y.push({
            target: G,
            operator: ">"
        }), {
            skip: 2
        };
        if (T_(B) && !X(B)) return Y.push({
            target: B,
            operator: ">"
        }), {
            skip: 1
        }
    }
    return {
        skip: 0
    }
}

