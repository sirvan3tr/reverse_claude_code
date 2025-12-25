var HQ = O(() => {
    Q0();
    SC9 = {
        cwd() {
            return process.cwd()
        },
        existsSync(A) {
            return oI("existsSync", () => l9.existsSync(A))
        },
        async stat(A) {
            return jC9(A)
        },
        statSync(A) {
            return oI("statSync", () => l9.statSync(A))
        },
        lstatSync(A) {
            return oI("lstatSync", () => l9.lstatSync(A))
        },
        readFileSync(A, Q) {
            return oI("readFileSync", () => l9.readFileSync(A, {
                encoding: Q.encoding
            }))
        },
        readFileBytesSync(A) {
            return oI("readFileBytesSync", () => l9.readFileSync(A))
        },
        readSync(A, Q) {
            return oI("readSync", () => {
                let B = void 0;
                try {
                    B = l9.openSync(A, "r");
                    let G = Buffer.alloc(Q.length),
                        Z = l9.readSync(B, G, 0, Q.length, 0);
                    return {
                        buffer: G,
                        bytesRead: Z
                    }
                } finally {
                    if (B) l9.closeSync(B)
                }
            })
        },
        writeFileSync(A, Q, B) {
            return oI("writeFileSync", () => {
                let G = l9.existsSync(A);
                if (!B.flush) {
                    let Y = {
                        encoding: B.encoding
                    };
                    if (!G) Y.mode = B.mode ?? 384;
                    else if (B.mode !== void 0) Y.mode = B.mode;
                    l9.writeFileSync(A, Q, Y);
                    return
                }
                let Z;
                try {
                    let Y = !G ? B.mode ?? 384 : B.mode;
                    Z = l9.openSync(A, "w", Y), l9.writeFileSync(Z, Q, {
                        encoding: B.encoding
                    }), l9.fsyncSync(Z)
                } finally {
                    if (Z) l9.closeSync(Z)
                }
            })
        },
        appendFileSync(A, Q, B) {
            return oI("appendFileSync", () => {
                if (!l9.existsSync(A)) {
                    let G = B?.mode ?? 384,
                        Z = l9.openSync(A, "a", G);
                    try {
                        l9.appendFileSync(Z, Q)
                    } finally {
                        l9.closeSync(Z)
                    }
                } else l9.appendFileSync(A, Q)
            })
        },
        copyFileSync(A, Q) {
            return oI("copyFileSync", () => l9.copyFileSync(A, Q))
        },
        unlinkSync(A) {
            return oI("unlinkSync", () => l9.unlinkSync(A))
        },
        renameSync(A, Q) {
            return oI("renameSync", () => l9.renameSync(A, Q))
        },
        linkSync(A, Q) {
            return oI("linkSync", () => l9.linkSync(A, Q))
        },
        symlinkSync(A, Q) {
            return oI("symlinkSync", () => l9.symlinkSync(A, Q))
        },
        readlinkSync(A) {
            return oI("readlinkSync", () => l9.readlinkSync(A))
        },
        realpathSync(A) {
            return oI("realpathSync", () => l9.realpathSync(A))
        },
        mkdirSync(A) {
            return oI("mkdirSync", () => {
                if (!l9.existsSync(A)) l9.mkdirSync(A, {
                    recursive: !0,
                    mode: 448
                })
            })
        },
        readdirSync(A) {
            return oI("readdirSync", () => l9.readdirSync(A, {
                withFileTypes: !0
            }))
        },
        readdirStringSync(A) {
            return oI("readdirStringSync", () => l9.readdirSync(A))
        },
        isDirEmptySync(A) {
            return oI("isDirEmptySync", () => {
                return this.readdirSync(A).length === 0
            })
        },
        rmdirSync(A) {
            return oI("rmdirSync", () => l9.rmdirSync(A))
        },
        rmSync(A, Q) {
            return oI("rmSync", () => l9.rmSync(A, Q))
        },
        createWriteStream(A) {
            return l9.createWriteStream(A)
        }
    }, xC9 = SC9
});
