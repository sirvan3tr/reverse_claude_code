var UPB = U((CPB) => {
    var ks1, bs1, fs1;
    Object.defineProperty(CPB, "__esModule", {
        value: !0
    });
    CPB.FileSubjectTokenSupplier = void 0;
    var hs1 = LA("util"),
        gs1 = LA("fs"),
        Vz3 = (0, hs1.promisify)((ks1 = gs1.readFile) !== null && ks1 !== void 0 ? ks1 : () => {}),
        Hz3 = (0, hs1.promisify)((bs1 = gs1.realpath) !== null && bs1 !== void 0 ? bs1 : () => {}),
        Dz3 = (0, hs1.promisify)((fs1 = gs1.lstat) !== null && fs1 !== void 0 ? fs1 : () => {});
    class zPB {
        constructor(A) {
            this.filePath = A.filePath, this.formatType = A.formatType, this.subjectTokenFieldName = A.subjectTokenFieldName
        }
        async getSubjectToken(A) {
            let Q = this.filePath;
            try {
                if (Q = await Hz3(Q), !(await Dz3(Q)).isFile()) throw Error()
            } catch (Z) {
                if (Z instanceof Error) Z.message = `The file at ${Q} does not exist, or it is not a file. ${Z.message}`;
                throw Z
            }
            let B, G = await Vz3(Q, {
                encoding: "utf8"
            });
            if (this.formatType === "text") B = G;
            else if (this.formatType === "json" && this.subjectTokenFieldName) B = JSON.parse(G)[this.subjectTokenFieldName];
            if (!B) throw Error("Unable to parse the subject_token from the credential_source file");
            return B
        }
    }
    CPB.FileSubjectTokenSupplier = zPB
});
