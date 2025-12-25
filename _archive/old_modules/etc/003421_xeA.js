var xeA = U((oWG, LVB) => {
    var WVB = LA("child_process"),
        {
            isLinux: TYA,
            getReport: KVB
        } = ZVB(),
        {
            LDD_PATH: SeA,
            readFile: VVB,
            readFileSync: HVB
        } = XVB(),
        Fv, Ev, ki = "",
        DVB = () => {
            if (!ki) return new Promise((A) => {
                WVB.exec("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", (Q, B) => {
                    ki = Q ? " " : B, A(ki)
                })
            });
            return ki
        },
        FVB = () => {
            if (!ki) try {
                ki = WVB.execSync("getconf GNU_LIBC_VERSION 2>&1 || true; ldd --version 2>&1 || true", {
                    encoding: "utf8"
                })
            } catch (A) {
                ki = " "
            }
            return ki
        },
        bi = "glibc",
        EVB = /LIBC[a-z0-9 \-).]*?(\d+\.\d+)/i,
        jYA = "musl",
        WA3 = (A) => A.includes("libc.musl-") || A.includes("ld-musl-"),
        zVB = () => {
            let A = KVB();
            if (A.header && A.header.glibcVersionRuntime) return bi;
            if (Array.isArray(A.sharedObjects)) {
                if (A.sharedObjects.some(WA3)) return jYA
            }
            return null
        },
        CVB = (A) => {
            let [Q, B] = A.split(/[\r\n]+/);
            if (Q && Q.includes(bi)) return bi;
            if (B && B.includes(jYA)) return jYA;
            return null
        },
        $VB = (A) => {
            if (A.includes("musl")) return jYA;
            if (A.includes("GNU C Library")) return bi;
            return null
        },
        KA3 = async () => {
            if (Fv !== void 0) return Fv;
            Fv = null;
            try {
                let A = await VVB(SeA);
                Fv = $VB(A)
            } catch (A) {}
            return Fv
        }, VA3 = () => {
            if (Fv !== void 0) return Fv;
            Fv = null;
            try {
                let A = HVB(SeA);
                Fv = $VB(A)
            } catch (A) {}
            return Fv
        }, UVB = async () => {
            let A = null;
            if (TYA()) {
                if (A = await KA3(), !A) A = zVB();
                if (!A) {
                    let Q = await DVB();
                    A = CVB(Q)
                }
            }
            return A
        }, wVB = () => {
            let A = null;
            if (TYA()) {
                if (A = VA3(), !A) A = zVB();
                if (!A) {
                    let Q = FVB();
                    A = CVB(Q)
                }
            }
            return A
        }, HA3 = async () => TYA() && await UVB() !== bi, DA3 = () => TYA() && wVB() !== bi, FA3 = async () => {
            if (Ev !== void 0) return Ev;
            Ev = null;
            try {
                let Q = (await VVB(SeA)).match(EVB);
                if (Q) Ev = Q[1]
            } catch (A) {}
            return Ev
        }, EA3 = () => {
            if (Ev !== void 0) return Ev;
            Ev = null;
            try {
                let Q = HVB(SeA).match(EVB);
                if (Q) Ev = Q[1]
            } catch (A) {}
            return Ev
        }, qVB = () => {
            let A = KVB();
            if (A.header && A.header.glibcVersionRuntime) return A.header.glibcVersionRuntime;
            return null
        }, IVB = (A) => A.trim().split(/\s+/)[1], NVB = (A) => {
            let [Q, B, G] = A.split(/[\r\n]+/);
            if (Q && Q.includes(bi)) return IVB(Q);
            if (B && G && B.includes(jYA)) return IVB(G);
            return null
        }, zA3 = async () => {
            let A = null;
            if (TYA()) {
                if (A = await FA3(), !A) A = qVB();
                if (!A) {
                    let Q = await DVB();
                    A = NVB(Q)
                }
            }
            return A
        }, CA3 = () => {
            let A = null;
            if (TYA()) {
                if (A = EA3(), !A) A = qVB();
                if (!A) {
                    let Q = FVB();
                    A = NVB(Q)
                }
            }
            return A
        };
    LVB.exports = {
        GLIBC: bi,
        MUSL: jYA,
        family: UVB,
        familySync: wVB,
        isNonGlibcLinux: HA3,
        isNonGlibcLinuxSync: DA3,
        version: zA3,
        versionSync: CA3
    }
});
