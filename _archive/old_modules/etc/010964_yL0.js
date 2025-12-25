var yL0 = U((y57) => {
    var S57 = fbA();

    function HZ9(A, Q) {
        let B = A.a / 255,
            G = Q + '="' + A.hex + '"';
        return B < 1 ? G + " " + Q + '-opacity="' + B.toFixed(2).slice(1) + '"' : G
    }

    function xL0(A, Q, B) {
        let G = A + Q;
        if (typeof B < "u") G += " " + B;
        return G
    }

    function x57(A, Q, B) {
        let G = "",
            Z = 0,
            Y = !1,
            J = 0;
        for (let X = 0; X < A.length; X++) {
            let I = Math.floor(X % Q),
                W = Math.floor(X / Q);
            if (!I && !Y) Y = !0;
            if (A[X]) {
                if (J++, !(X > 0 && I > 0 && A[X - 1])) G += Y ? xL0("M", I + B, 0.5 + W + B) : xL0("m", Z, 0), Z = 0, Y = !1;
                if (!(I + 1 < Q && A[X + 1])) G += xL0("h", J), J = 0
            } else Z++
        }
        return G
    }
    y57.render = function(Q, B, G) {
        let Z = S57.getOptions(B),
            Y = Q.modules.size,
            J = Q.modules.data,
            X = Y + Z.margin * 2,
            I = !Z.color.light.a ? "" : "<path " + HZ9(Z.color.light, "fill") + ' d="M0 0h' + X + "v" + X + 'H0z"/>',
            W = "<path " + HZ9(Z.color.dark, "stroke") + ' d="' + x57(J, Y, Z.margin) + '"/>',
            K = 'viewBox="0 0 ' + X + " " + X + '"',
            H = '<svg xmlns="http://www.w3.org/2000/svg" ' + (!Z.width ? "" : 'width="' + Z.width + '" height="' + Z.width + '" ') + K + ' shape-rendering="crispEdges">' + I + W + `</svg>
`;
        if (typeof G === "function") G(null, H);
        return H
    }
});
