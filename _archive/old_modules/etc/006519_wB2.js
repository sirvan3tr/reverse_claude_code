var wB2 = U((t6Z, UB2) => {
    var Hz = nD(),
        aTA = LA("path"),
        q05 = zP().mkdirsSync,
        N05 = w70().utimesMillisSync,
        oTA = B2A();

    function L05(A, Q, B) {
        if (typeof B === "function") B = {
            filter: B
        };
        if (B = B || {}, B.clobber = "clobber" in B ? !!B.clobber : !0, B.overwrite = "overwrite" in B ? !!B.overwrite : B.clobber, B.preserveTimestamps && process.arch === "ia32") process.emitWarning(`Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`, "Warning", "fs-extra-WARN0002");
        let {
            srcStat: G,
            destStat: Z
        } = oTA.checkPathsSync(A, Q, "copy", B);
        return oTA.checkParentPathsSync(A, G, Q, "copy"), O05(Z, A, Q, B)
    }

    function O05(A, Q, B, G) {
        if (G.filter && !G.filter(Q, B)) return;
        let Z = aTA.dirname(B);
        if (!Hz.existsSync(Z)) q05(Z);
        return zB2(A, Q, B, G)
    }

    function M05(A, Q, B, G) {
        if (G.filter && !G.filter(Q, B)) return;
        return zB2(A, Q, B, G)
    }

    function zB2(A, Q, B, G) {
        let Y = (G.dereference ? Hz.statSync : Hz.lstatSync)(Q);
        if (Y.isDirectory()) return x05(Y, A, Q, B, G);
        else if (Y.isFile() || Y.isCharacterDevice() || Y.isBlockDevice()) return R05(Y, A, Q, B, G);
        else if (Y.isSymbolicLink()) return k05(A, Q, B, G);
        else if (Y.isSocket()) throw Error(`Cannot copy a socket file: ${Q}`);
        else if (Y.isFIFO()) throw Error(`Cannot copy a FIFO pipe: ${Q}`);
        throw Error(`Unknown file: ${Q}`)
    }

    function R05(A, Q, B, G, Z) {
        if (!Q) return CB2(A, B, G, Z);
        return _05(A, B, G, Z)
    }

    function _05(A, Q, B, G) {
        if (G.overwrite) return Hz.unlinkSync(B), CB2(A, Q, B, G);
        else if (G.errorOnExist) throw Error(`'${B}' already exists`)
    }

    function CB2(A, Q, B, G) {
        if (Hz.copyFileSync(Q, B), G.preserveTimestamps) j05(A.mode, Q, B);
        return N70(B, A.mode)
    }

    function j05(A, Q, B) {
        if (T05(A)) P05(B, A);
        return S05(Q, B)
    }

    function T05(A) {
        return (A & 128) === 0
    }

    function P05(A, Q) {
        return N70(A, Q | 128)
    }

    function N70(A, Q) {
        return Hz.chmodSync(A, Q)
    }

    function S05(A, Q) {
        let B = Hz.statSync(A);
        return N05(Q, B.atime, B.mtime)
    }

    function x05(A, Q, B, G, Z) {
        if (!Q) return y05(A.mode, B, G, Z);
        return $B2(B, G, Z)
    }

    function y05(A, Q, B, G) {
        return Hz.mkdirSync(B), $B2(Q, B, G), N70(B, A)
    }

    function $B2(A, Q, B) {
        Hz.readdirSync(A).forEach((G) => v05(G, A, Q, B))
    }

    function v05(A, Q, B, G) {
        let Z = aTA.join(Q, A),
            Y = aTA.join(B, A),
            {
                destStat: J
            } = oTA.checkPathsSync(Z, Y, "copy", G);
        return M05(J, Z, Y, G)
    }

    function k05(A, Q, B, G) {
        let Z = Hz.readlinkSync(Q);
        if (G.dereference) Z = aTA.resolve(process.cwd(), Z);
        if (!A) return Hz.symlinkSync(Z, B);
        else {
            let Y;
            try {
                Y = Hz.readlinkSync(B)
            } catch (J) {
                if (J.code === "EINVAL" || J.code === "UNKNOWN") return Hz.symlinkSync(Z, B);
                throw J
            }
            if (G.dereference) Y = aTA.resolve(process.cwd(), Y);
            if (oTA.isSrcSubdir(Z, Y)) throw Error(`Cannot copy '${Z}' to a subdirectory of itself, '${Y}'.`);
            if (Hz.statSync(B).isDirectory() && oTA.isSrcSubdir(Y, Z)) throw Error(`Cannot overwrite '${Y}' with '${Z}'.`);
            return b05(Z, B)
        }
    }

    function b05(A, Q) {
        return Hz.unlinkSync(Q), Hz.symlinkSync(A, Q)
    }
    UB2.exports = L05
});
