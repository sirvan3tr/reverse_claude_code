var ZZ9 = U((W57) => {
    var X57 = LA("fs"),
        I57 = BZ9().PNG,
        PL0 = fbA();
    W57.render = function(Q, B) {
        let G = PL0.getOptions(B),
            Z = G.rendererOpts,
            Y = PL0.getImageWidth(Q.modules.size, G);
        Z.width = Y, Z.height = Y;
        let J = new I57(Z);
        return PL0.qrToImageData(J.data, Q, G), J
    };
    W57.renderToDataURL = function(Q, B, G) {
        if (typeof G > "u") G = B, B = void 0;
        W57.renderToBuffer(Q, B, function(Z, Y) {
            if (Z) G(Z);
            let J = "data:image/png;base64,";
            J += Y.toString("base64"), G(null, J)
        })
    };
    W57.renderToBuffer = function(Q, B, G) {
        if (typeof G > "u") G = B, B = void 0;
        let Z = W57.render(Q, B),
            Y = [];
        Z.on("error", G), Z.on("data", function(J) {
            Y.push(J)
        }), Z.on("end", function() {
            G(null, Buffer.concat(Y))
        }), Z.pack()
    };
    W57.renderToFile = function(Q, B, G, Z) {
        if (typeof Z > "u") Z = G, G = void 0;
        let Y = !1,
            J = (...I) => {
                if (Y) return;
                Y = !0, Z.apply(null, I)
            },
            X = X57.createWriteStream(Q);
        X.on("error", J), X.on("close", J), W57.renderToFileStream(X, B, G)
    };
    W57.renderToFileStream = function(Q, B, G) {
        W57.render(B, G).pack().pipe(Q)
    }
});
