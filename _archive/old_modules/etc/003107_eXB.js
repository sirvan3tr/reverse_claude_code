var eXB = U((EZG, tXB) => {
    var {
        tokenChars: ws8
    } = VYA();

    function qs8(A) {
        let Q = new Set,
            B = -1,
            G = -1,
            Z = 0;
        for (Z; Z < A.length; Z++) {
            let J = A.charCodeAt(Z);
            if (G === -1 && ws8[J] === 1) {
                if (B === -1) B = Z
            } else if (Z !== 0 && (J === 32 || J === 9)) {
                if (G === -1 && B !== -1) G = Z
            } else if (J === 44) {
                if (B === -1) throw SyntaxError(`Unexpected character at index ${Z}`);
                if (G === -1) G = Z;
                let X = A.slice(B, G);
                if (Q.has(X)) throw SyntaxError(`The "${X}" subprotocol is duplicated`);
                Q.add(X), B = G = -1
            } else throw SyntaxError(`Unexpected character at index ${Z}`)
        }
        if (B === -1 || G !== -1) throw SyntaxError("Unexpected end of input");
        let Y = A.slice(B, Z);
        if (Q.has(Y)) throw SyntaxError(`The "${Y}" subprotocol is duplicated`);
        return Q.add(Y), Q
    }
    tXB.exports = {
        parse: qs8
    }
});
