var aj1 = U((G$Q) => {
    Object.defineProperty(G$Q, "__esModule", {
        value: !0
    });
    G$Q.getHomeDir = void 0;
    var Pe4 = LA("os"),
        Se4 = LA("path"),
        nj1 = {},
        xe4 = () => {
            if (process && process.geteuid) return `${process.geteuid()}`;
            return "DEFAULT"
        },
        ye4 = () => {
            let {
                HOME: A,
                USERPROFILE: Q,
                HOMEPATH: B,
                HOMEDRIVE: G = `C:${Se4.sep}`
            } = process.env;
            if (A) return A;
            if (Q) return Q;
            if (B) return `${G}${B}`;
            let Z = xe4();
            if (!nj1[Z]) nj1[Z] = (0, Pe4.homedir)();
            return nj1[Z]
        };
    G$Q.getHomeDir = ye4
});
