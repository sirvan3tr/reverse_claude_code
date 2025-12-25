var ef = (A, Q, B = 3) => {
        let G = 0,
            Z = _QQ(50, 250);
        return TQQ((Y) => {
            let J = Y.loaded,
                X = Y.lengthComputable ? Y.total : void 0,
                I = J - G,
                W = Z(I),
                K = J <= X;
            G = J;
            let V = {
                loaded: J,
                total: X,
                progress: X ? J / X : void 0,
                bytes: I,
                rate: W ? W : void 0,
                estimated: W && X && K ? (X - J) / W : void 0,
                event: Y,
                lengthComputable: X != null,
                [Q ? "download" : "upload"]: !0
            };
            A(V)
        }, B)
    },
    o3A = (A, Q) => {
        let B = A != null;
        return [(G) => Q[0]({
            lengthComputable: B,
            total: A,
            loaded: G
        }), Q[1]]
    },
    r3A = (A) => (...Q) => o1.asap(() => A(...Q));
