var y79 = U((q67) => {
    q67.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
    };
    var s4A = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
    };
    q67.isValid = function(Q) {
        return Q != null && Q !== "" && !isNaN(Q) && Q >= 0 && Q <= 7
    };
    q67.from = function(Q) {
        return q67.isValid(Q) ? parseInt(Q, 10) : void 0
    };
    q67.getPenaltyN1 = function(Q) {
        let B = Q.size,
            G = 0,
            Z = 0,
            Y = 0,
            J = null,
            X = null;
        for (let I = 0; I < B; I++) {
            Z = Y = 0, J = X = null;
            for (let W = 0; W < B; W++) {
                let K = Q.get(I, W);
                if (K === J) Z++;
                else {
                    if (Z >= 5) G += s4A.N1 + (Z - 5);
                    J = K, Z = 1
                }
                if (K = Q.get(W, I), K === X) Y++;
                else {
                    if (Y >= 5) G += s4A.N1 + (Y - 5);
                    X = K, Y = 1
                }
            }
            if (Z >= 5) G += s4A.N1 + (Z - 5);
            if (Y >= 5) G += s4A.N1 + (Y - 5)
        }
        return G
    };
    q67.getPenaltyN2 = function(Q) {
        let B = Q.size,
            G = 0;
        for (let Z = 0; Z < B - 1; Z++)
            for (let Y = 0; Y < B - 1; Y++) {
                let J = Q.get(Z, Y) + Q.get(Z, Y + 1) + Q.get(Z + 1, Y) + Q.get(Z + 1, Y + 1);
                if (J === 4 || J === 0) G++
            }
        return G * s4A.N2
    };
    q67.getPenaltyN3 = function(Q) {
        let B = Q.size,
            G = 0,
            Z = 0,
            Y = 0;
        for (let J = 0; J < B; J++) {
            Z = Y = 0;
            for (let X = 0; X < B; X++) {
                if (Z = Z << 1 & 2047 | Q.get(J, X), X >= 10 && (Z === 1488 || Z === 93)) G++;
                if (Y = Y << 1 & 2047 | Q.get(X, J), X >= 10 && (Y === 1488 || Y === 93)) G++
            }
        }
        return G * s4A.N3
    };
    q67.getPenaltyN4 = function(Q) {
        let B = 0,
            G = Q.data.length;
        for (let Y = 0; Y < G; Y++) B += Q.data[Y];
        return Math.abs(Math.ceil(B * 100 / G / 5) - 10) * s4A.N4
    };

    function w67(A, Q, B) {
        switch (A) {
            case q67.Patterns.PATTERN000:
                return (Q + B) % 2 === 0;
            case q67.Patterns.PATTERN001:
                return Q % 2 === 0;
            case q67.Patterns.PATTERN010:
                return B % 3 === 0;
            case q67.Patterns.PATTERN011:
                return (Q + B) % 3 === 0;
            case q67.Patterns.PATTERN100:
                return (Math.floor(Q / 2) + Math.floor(B / 3)) % 2 === 0;
            case q67.Patterns.PATTERN101:
                return Q * B % 2 + Q * B % 3 === 0;
            case q67.Patterns.PATTERN110:
                return (Q * B % 2 + Q * B % 3) % 2 === 0;
            case q67.Patterns.PATTERN111:
                return (Q * B % 3 + (Q + B) % 2) % 2 === 0;
            default:
                throw Error("bad maskPattern:" + A)
        }
    }
    q67.applyMask = function(Q, B) {
        let G = B.size;
        for (let Z = 0; Z < G; Z++)
            for (let Y = 0; Y < G; Y++) {
                if (B.isReserved(Y, Z)) continue;
                B.xor(Y, Z, w67(Q, Y, Z))
            }
    };
    q67.getBestMask = function(Q, B) {
        let G = Object.keys(q67.Patterns).length,
            Z = 0,
            Y = 1 / 0;
        for (let J = 0; J < G; J++) {
            B(J), q67.applyMask(J, Q);
            let X = q67.getPenaltyN1(Q) + q67.getPenaltyN2(Q) + q67.getPenaltyN3(Q) + q67.getPenaltyN4(Q);
            if (q67.applyMask(J, Q), X < Y) Y = X, Z = J
        }
        return Z
    }
});
