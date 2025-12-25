var EFB = O(() => {
    PN = {
        FILE_TYPE: "files",
        DIR_TYPE: "directories",
        FILE_DIR_TYPE: "files_directories",
        EVERYTHING_TYPE: "all"
    }, ki1 = {
        root: ".",
        fileFilter: (A) => !0,
        directoryFilter: (A) => !0,
        type: PN.FILE_TYPE,
        lstat: !1,
        depth: 2147483648,
        alwaysStat: !1,
        highWaterMark: 4096
    };
    Object.freeze(ki1);
    uB3 = new Set(["ENOENT", "EPERM", "EACCES", "ELOOP", HFB]), WFB = [PN.DIR_TYPE, PN.EVERYTHING_TYPE, PN.FILE_DIR_TYPE, PN.FILE_TYPE], mB3 = new Set([PN.DIR_TYPE, PN.EVERYTHING_TYPE, PN.FILE_DIR_TYPE]), dB3 = new Set([PN.EVERYTHING_TYPE, PN.FILE_DIR_TYPE, PN.FILE_TYPE]), cB3 = process.platform === "win32";
    DFB = class DFB extends bB3 {
        constructor(A = {}) {
            super({
                objectMode: !0,
                autoDestroy: !0,
                highWaterMark: A.highWaterMark
            });
            let Q = {
                    ...ki1,
                    ...A
                },
                {
                    root: B,
                    type: G
                } = Q;
            this._fileFilter = VFB(Q.fileFilter), this._directoryFilter = VFB(Q.directoryFilter);
            let Z = Q.lstat ? XFB : yB3;
            if (cB3) this._stat = (Y) => Z(Y, {
                bigint: !0
            });
            else this._stat = Z;
            this._maxDepth = Q.depth ?? ki1.depth, this._wantsDir = G ? mB3.has(G) : !1, this._wantsFile = G ? dB3.has(G) : !1, this._wantsEverything = G === PN.EVERYTHING_TYPE, this._root = IFB(B), this._isDirent = !Q.alwaysStat, this._statsProp = this._isDirent ? "dirent" : "stats", this._rdOptions = {
                encoding: "utf8",
                withFileTypes: this._isDirent
            }, this.parents = [this._exploreDir(B, 1)], this.reading = !1, this.parent = void 0
        }
        async _read(A) {
            if (this.reading) return;
            this.reading = !0;
            try {
                while (!this.destroyed && A > 0) {
                    let Q = this.parent,
                        B = Q && Q.files;
                    if (B && B.length > 0) {
                        let {
                            path: G,
                            depth: Z
                        } = Q, Y = B.splice(0, A).map((X) => this._formatEntry(X, G)), J = await Promise.all(Y);
                        for (let X of J) {
                            if (!X) continue;
                            if (this.destroyed) return;
                            let I = await this._getEntryType(X);
                            if (I === "directory" && this._directoryFilter(X)) {
                                if (Z <= this._maxDepth) this.parents.push(this._exploreDir(X.fullPath, Z + 1));
                                if (this._wantsDir) this.push(X), A--
                            } else if ((I === "file" || this._includeAsFile(X)) && this._fileFilter(X)) {
                                if (this._wantsFile) this.push(X), A--
                            }
                        }
                    } else {
                        let G = this.parents.pop();
                        if (!G) {
                            this.push(null);
                            break
                        }
                        if (this.parent = await G, this.destroyed) return
                    }
                }
            } catch (Q) {
                this.destroy(Q)
            } finally {
                this.reading = !1
            }
        }
        async _exploreDir(A, Q) {
            let B;
            try {
                B = await vB3(A, this._rdOptions)
            } catch (G) {
                this._onError(G)
            }
            return {
                files: B,
                depth: Q,
                path: A
            }
        }
        async _formatEntry(A, Q) {
            let B, G = this._isDirent ? A.name : A;
            try {
                let Z = IFB(hB3(Q, G));
                B = {
                    path: fB3(this._root, Z),
                    fullPath: Z,
                    basename: G
                }, B[this._statsProp] = this._isDirent ? A : await this._stat(Z)
            } catch (Z) {
                this._onError(Z);
                return
            }
            return B
        }
        _onError(A) {
            if (pB3(A) && !this.destroyed) this.emit("warn", A);
            else this.destroy(A)
        }
        async _getEntryType(A) {
            if (!A && this._statsProp in A) return "";
            let Q = A[this._statsProp];
            if (Q.isFile()) return "file";
            if (Q.isDirectory()) return "directory";
            if (Q && Q.isSymbolicLink()) {
                let B = A.fullPath;
                try {
                    let G = await kB3(B),
                        Z = await XFB(G);
                    if (Z.isFile()) return "file";
                    if (Z.isDirectory()) {
                        let Y = G.length;
                        if (B.startsWith(G) && B.substr(Y, 1) === gB3) {
                            let J = Error(`Circular symlink detected: "${B}" points to "${G}"`);
                            return J.code = HFB, this._onError(J)
                        }
                        return "directory"
                    }
                } catch (G) {
                    return this._onError(G), ""
                }
            }
        }
        _includeAsFile(A) {
            let Q = A && A[this._statsProp];
            return Q && this._wantsEverything && !Q.isDirectory()
        }
    }
});
