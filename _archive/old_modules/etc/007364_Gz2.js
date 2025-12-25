var Gz2 = U((Bz2) => {
    var NI0 = Bz2,
        Qz2 = NI0.isAbsolute = function(Q) {
            return /^(?:\/|\w+:)/.test(Q)
        },
        qI0 = NI0.normalize = function(Q) {
            Q = Q.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
            var B = Q.split("/"),
                G = Qz2(Q),
                Z = "";
            if (G) Z = B.shift() + "/";
            for (var Y = 0; Y < B.length;)
                if (B[Y] === "..")
                    if (Y > 0 && B[Y - 1] !== "..") B.splice(--Y, 2);
                    else if (G) B.splice(Y, 1);
            else ++Y;
            else if (B[Y] === ".") B.splice(Y, 1);
            else ++Y;
            return Z + B.join("/")
        };
    NI0.resolve = function(Q, B, G) {
        if (!G) B = qI0(B);
        if (Qz2(B)) return B;
        if (!G) Q = qI0(Q);
        return (Q = Q.replace(/(?:\/|^)[^/]+$/, "")).length ? qI0(Q + "/" + B) : B
    }
});
