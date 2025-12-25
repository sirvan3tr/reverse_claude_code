var YU0 = U((Jn2) => {
    Object.defineProperty(Jn2, "__esModule", {
        value: !0
    });
    Jn2.backoff = void 0;

    function yt5(A) {
        var Q = Math.random() + 1,
            B = A.minTimeout,
            G = B === void 0 ? 500 : B,
            Z = A.factor,
            Y = Z === void 0 ? 2 : Z,
            J = A.attempt,
            X = A.maxTimeout,
            I = X === void 0 ? 1 / 0 : X;
        return Math.min(Q * G * Math.pow(Y, J), I)
    }
    Jn2.backoff = yt5
});
