var T$B = U((_$B) => {
    Object.defineProperty(_$B, "__esModule", {
        value: !0
    });
    _$B.toUtf8 = _$B.fromUtf8 = void 0;

    function T83(A) {
        return new TextEncoder().encode(A)
    }
    _$B.fromUtf8 = T83;

    function P83(A) {
        return new TextDecoder("utf-8").decode(A)
    }
    _$B.toUtf8 = P83
});
