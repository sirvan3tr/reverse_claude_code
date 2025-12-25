var tX0 = U((QF2) => {
    Object.defineProperty(QF2, "__esModule", {
        value: !0
    });
    QF2.CIPHER_SUITES = void 0;
    QF2.getDefaultRootsData = Iz5;
    var Xz5 = LA("fs");
    QF2.CIPHER_SUITES = process.env.GRPC_SSL_CIPHER_SUITES;
    var AF2 = process.env.GRPC_DEFAULT_SSL_ROOTS_FILE_PATH,
        sX0 = null;

    function Iz5() {
        if (AF2) {
            if (sX0 === null) sX0 = Xz5.readFileSync(AF2);
            return sX0
        }
        return null
    }
});
