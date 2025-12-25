var IZ2 = U((RIZ, XZ2) => {
    var LJ5 = /(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi,
        ZZ2 = /(?:^|\.)(\w+)(?:\(([^)]*)\))?/g,
        OJ5 = /^(['"])((?:\\.|(?!\1)[^\\])*)\1$/,
        MJ5 = /\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi,
        RJ5 = new Map([
            ["n", `
`],
            ["r", "\r"],
            ["t", "\t"],
            ["b", "\b"],
            ["f", "\f"],
            ["v", "\v"],
            ["0", "\x00"],
            ["\\", "\\"],
            ["e", "\x1B"],
            ["a", "\x07"]
        ]);

    function JZ2(A) {
        let Q = A[0] === "u",
            B = A[1] === "{";
        if (Q && !B && A.length === 5 || A[0] === "x" && A.length === 3) return String.fromCharCode(parseInt(A.slice(1), 16));
        if (Q && B) return String.fromCodePoint(parseInt(A.slice(2, -1), 16));
        return RJ5.get(A) || A
    }

    function _J5(A, Q) {
        let B = [],
            G = Q.trim().split(/\s*,\s*/g),
            Z;
        for (let Y of G) {
            let J = Number(Y);
            if (!Number.isNaN(J)) B.push(J);
            else if (Z = Y.match(OJ5)) B.push(Z[2].replace(MJ5, (X, I, W) => I ? JZ2(I) : W));
            else throw Error(`Invalid Chalk template style argument: ${Y} (in style '${A}')`)
        }
        return B
    }

    function jJ5(A) {
        ZZ2.lastIndex = 0;
        let Q = [],
            B;
        while ((B = ZZ2.exec(A)) !== null) {
            let G = B[1];
            if (B[2]) {
                let Z = _J5(G, B[2]);
                Q.push([G].concat(Z))
            } else Q.push([G])
        }
        return Q
    }

    function YZ2(A, Q) {
        let B = {};
        for (let Z of Q)
            for (let Y of Z.styles) B[Y[0]] = Z.inverse ? null : Y.slice(1);
        let G = A;
        for (let [Z, Y] of Object.entries(B)) {
            if (!Array.isArray(Y)) continue;
            if (!(Z in G)) throw Error(`Unknown Chalk style: ${Z}`);
            G = Y.length > 0 ? G[Z](...Y) : G[Z]
        }
        return G
    }
    XZ2.exports = (A, Q) => {
        let B = [],
            G = [],
            Z = [];
        if (Q.replace(LJ5, (Y, J, X, I, W, K) => {
                if (J) Z.push(JZ2(J));
                else if (I) {
                    let V = Z.join("");
                    Z = [], G.push(B.length === 0 ? V : YZ2(A, B)(V)), B.push({
                        inverse: X,
                        styles: jJ5(I)
                    })
                } else if (W) {
                    if (B.length === 0) throw Error("Found extraneous } in Chalk template literal");
                    G.push(YZ2(A, B)(Z.join(""))), Z = [], B.pop()
                } else Z.push(K)
            }), G.push(Z.join("")), B.length > 0) {
            let Y = `Chalk template literal is missing ${B.length} closing bracket${B.length===1?"":"s"} (\`}\`)`;
            throw Error(Y)
        }
        return G.join("")
    }
});
