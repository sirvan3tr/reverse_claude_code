var ZZ1 = U((ME2) => {
    Object.defineProperty(ME2, "__esModule", {
        value: !0
    });
    ME2.makeClientConstructor = OE2;
    ME2.loadPackageDefinition = j$5;
    var lSA = HI0(),
        M$5 = {
            unary: lSA.Client.prototype.makeUnaryRequest,
            server_stream: lSA.Client.prototype.makeServerStreamRequest,
            client_stream: lSA.Client.prototype.makeClientStreamRequest,
            bidi: lSA.Client.prototype.makeBidiStreamRequest
        };

    function FI0(A) {
        return ["__proto__", "prototype", "constructor"].includes(A)
    }

    function OE2(A, Q, B) {
        if (!B) B = {};
        class G extends lSA.Client {}
        return Object.keys(A).forEach((Z) => {
            if (FI0(Z)) return;
            let Y = A[Z],
                J;
            if (typeof Z === "string" && Z.charAt(0) === "$") throw Error("Method names cannot start with $");
            if (Y.requestStream)
                if (Y.responseStream) J = "bidi";
                else J = "client_stream";
            else if (Y.responseStream) J = "server_stream";
            else J = "unary";
            let {
                requestSerialize: X,
                responseDeserialize: I
            } = Y, W = R$5(M$5[J], Y.path, X, I);
            if (G.prototype[Z] = W, Object.assign(G.prototype[Z], Y), Y.originalName && !FI0(Y.originalName)) G.prototype[Y.originalName] = G.prototype[Z]
        }), G.service = A, G.serviceName = Q, G
    }

    function R$5(A, Q, B, G) {
        return function(...Z) {
            return A.call(this, Q, B, G, ...Z)
        }
    }

    function _$5(A) {
        return "format" in A
    }

    function j$5(A) {
        let Q = {};
        for (let B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) {
                let G = A[B],
                    Z = B.split(".");
                if (Z.some((X) => FI0(X))) continue;
                let Y = Z[Z.length - 1],
                    J = Q;
                for (let X of Z.slice(0, -1)) {
                    if (!J[X]) J[X] = {};
                    J = J[X]
                }
                if (_$5(G)) J[Y] = G;
                else J[Y] = OE2(G, Y, {})
            } return Q
    }
});
