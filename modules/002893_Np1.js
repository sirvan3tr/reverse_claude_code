var Np1 = U((pGB) => {
    Object.defineProperty(pGB, "__esModule", {
        value: !0
    });
    pGB.normalizeType = pGB.normalizeArch = void 0;
    var Ga8 = (A) => {
        switch (A) {
            case "arm":
                return "arm32";
            case "ppc":
                return "ppc32";
            case "x64":
                return "amd64";
            default:
                return A
        }
    };
    pGB.normalizeArch = Ga8;
    var Za8 = (A) => {
        switch (A) {
            case "sunos":
                return "solaris";
            case "win32":
                return "windows";
            default:
                return A
        }
    };
    pGB.normalizeType = Za8
});
