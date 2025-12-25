var r5B = U((a5B) => {
    Object.defineProperty(a5B, "__esModule", {
        value: !0
    });
    a5B.validateValue = a5B.validateKey = void 0;
    var Wp1 = "[_0-9a-z-*/]",
        vl8 = `[a-z]${Wp1}{0,255}`,
        kl8 = `[a-z0-9]${Wp1}{0,240}@[a-z]${Wp1}{0,13}`,
        bl8 = new RegExp(`^(?:${vl8}|${kl8})$`),
        fl8 = /^[ -~]{0,255}[!-~]$/,
        hl8 = /,|=/;

    function gl8(A) {
        return bl8.test(A)
    }
    a5B.validateKey = gl8;

    function ul8(A) {
        return fl8.test(A) && !hl8.test(A)
    }
    a5B.validateValue = ul8
});
