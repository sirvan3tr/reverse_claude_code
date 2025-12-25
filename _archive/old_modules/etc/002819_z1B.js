var z1B = U((F1B) => {
    Object.defineProperty(F1B, "__esModule", {
        value: !0
    });
    F1B.validateValue = F1B.validateKey = void 0;
    var _d1 = "[_0-9a-z-*/]",
        Hx8 = `[a-z]${_d1}{0,255}`,
        Dx8 = `[a-z0-9]${_d1}{0,240}@[a-z]${_d1}{0,13}`,
        Fx8 = new RegExp(`^(?:${Hx8}|${Dx8})$`),
        Ex8 = /^[ -~]{0,255}[!-~]$/,
        zx8 = /,|=/;

    function Cx8(A) {
        return Fx8.test(A)
    }
    F1B.validateKey = Cx8;

    function $x8(A) {
        return Ex8.test(A) && !zx8.test(A)
    }
    F1B.validateValue = $x8
});
