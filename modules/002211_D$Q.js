var D$Q = U((V$Q) => {
    Object.defineProperty(V$Q, "__esModule", {
        value: !0
    });
    V$Q.readFile = V$Q.fileIntercept = V$Q.filePromises = void 0;
    var re4 = LA("node:fs/promises");
    V$Q.filePromises = {};
    V$Q.fileIntercept = {};
    var se4 = (A, Q) => {
        if (V$Q.fileIntercept[A] !== void 0) return V$Q.fileIntercept[A];
        if (!V$Q.filePromises[A] || Q?.ignoreCache) V$Q.filePromises[A] = (0, re4.readFile)(A, "utf8");
        return V$Q.filePromises[A]
    };
    V$Q.readFile = se4
});
