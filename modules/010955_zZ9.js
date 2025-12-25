var zZ9 = U((u57) => {
    var vL0 = fbA();

    function h57(A, Q, B) {
        if (A.clearRect(0, 0, Q.width, Q.height), !Q.style) Q.style = {};
        Q.height = B, Q.width = B, Q.style.height = B + "px", Q.style.width = B + "px"
    }

    function g57() {
        try {
            return document.createElement("canvas")
        } catch (A) {
            throw Error("You need to specify a canvas element")
        }
    }
    u57.render = function(Q, B, G) {
        let Z = G,
            Y = B;
        if (typeof Z > "u" && (!B || !B.getContext)) Z = B, B = void 0;
        if (!B) Y = g57();
        Z = vL0.getOptions(Z);
        let J = vL0.getImageWidth(Q.modules.size, Z),
            X = Y.getContext("2d"),
            I = X.createImageData(J, J);
        return vL0.qrToImageData(I.data, Q, Z), h57(X, Y, J), X.putImageData(I, 0, 0), Y
    };
    u57.renderToDataURL = function(Q, B, G) {
        let Z = G;
        if (typeof Z > "u" && (!B || !B.getContext)) Z = B, B = void 0;
        if (!Z) Z = {};
        let Y = u57.render(Q, B, Z),
            J = Z.type || "image/png",
            X = Z.rendererOpts || {};
        return Y.toDataURL(J, X.quality)
    }
});
