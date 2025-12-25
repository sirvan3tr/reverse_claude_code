var oj1 = U((Y$Q) => {
    Object.defineProperty(Y$Q, "__esModule", {
        value: !0
    });
    Y$Q.getSSOTokenFilepath = void 0;
    var ve4 = LA("crypto"),
        ke4 = LA("path"),
        be4 = aj1(),
        fe4 = (A) => {
            let B = (0, ve4.createHash)("sha1").update(A).digest("hex");
            return (0, ke4.join)((0, be4.getHomeDir)(), ".aws", "sso", "cache", `${B}.json`)
        };
    Y$Q.getSSOTokenFilepath = fe4
});
