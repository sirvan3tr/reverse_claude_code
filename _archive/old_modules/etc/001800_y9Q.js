var y9Q = U((x9Q) => {
    Object.defineProperty(x9Q, "__esModule", {
        value: !0
    });
    var o84 = VN1(),
        S9Q = LE();

    function r84() {
        return typeof window < "u" && (!o84.isNodeEnv() || s84())
    }

    function s84() {
        return S9Q.GLOBAL_OBJ.process !== void 0 && S9Q.GLOBAL_OBJ.process.type === "renderer"
    }
    x9Q.isBrowser = r84
});
