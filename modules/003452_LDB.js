var LDB = U((bKG, NDB) => {
    var mQ3 = LA("node:events"),
        oeA = xeA(),
        hM = Dv(),
        {
            runtimePlatformArch: dQ3
        } = Xi1(),
        _C = YLA(),
        wDB = dQ3(),
        wi1 = _C.libvipsVersion(),
        gi = _C.format();
    gi.heif.output.alias = ["avif", "heic"];
    gi.jpeg.output.alias = ["jpe", "jpg"];
    gi.tiff.output.alias = ["tif"];
    gi.jp2k.output.alias = ["j2c", "j2k", "jp2", "jpx"];
    var pQ3 = {
            nearest: "nearest",
            bilinear: "bilinear",
            bicubic: "bicubic",
            locallyBoundedBicubic: "lbb",
            nohalo: "nohalo",
            vertexSplitQuadraticBasisSpline: "vsqbs"
        },
        bYA = {
            vips: wi1.semver
        };
    if (!wi1.isGlobal)
        if (!wi1.isWasm) try {
            bYA = LA(`@img/sharp-${wDB}/versions`)
        } catch (A) {
            try {
                bYA = LA(`@img/sharp-libvips-${wDB}/versions`)
            } catch (Q) {}
        } else try {
            bYA = (() => {
                throw new Error("Cannot require module " + "@img/sharp-wasm32/versions");
            })()
        } catch (A) {}
    bYA.sharp = Yi1().version;
    if (bYA.heif && gi.heif) gi.heif.input.fileSuffix = [".avif"], gi.heif.output.alias = ["avif"];

    function qDB(A) {
        if (hM.bool(A))
            if (A) return _C.cache(50, 20, 100);
            else return _C.cache(0, 0, 0);
        else if (hM.object(A)) return _C.cache(A.memory, A.files, A.items);
        else return _C.cache()
    }
    qDB(!0);

    function cQ3(A) {
        return _C.concurrency(hM.integer(A) ? A : null)
    }
    if (oeA.familySync() === oeA.GLIBC && !_C._isUsingJemalloc()) _C.concurrency(1);
    else if (oeA.familySync() === oeA.MUSL && _C.concurrency() === 1024) _C.concurrency(LA("node:os").availableParallelism());
    var lQ3 = new mQ3.EventEmitter;

    function iQ3() {
        return _C.counters()
    }

    function nQ3(A) {
        return _C.simd(hM.bool(A) ? A : null)
    }

    function aQ3(A) {
        if (hM.object(A))
            if (Array.isArray(A.operation) && A.operation.every(hM.string)) _C.block(A.operation, !0);
            else throw hM.invalidParameterError("operation", "Array<string>", A.operation);
        else throw hM.invalidParameterError("options", "object", A)
    }

    function oQ3(A) {
        if (hM.object(A))
            if (Array.isArray(A.operation) && A.operation.every(hM.string)) _C.block(A.operation, !1);
            else throw hM.invalidParameterError("operation", "Array<string>", A.operation);
        else throw hM.invalidParameterError("options", "object", A)
    }
    NDB.exports = function(A) {
        A.cache = qDB, A.concurrency = cQ3, A.counters = iQ3, A.simd = nQ3, A.format = gi, A.interpolators = pQ3, A.versions = bYA, A.queue = lQ3, A.block = aQ3, A.unblock = oQ3
    }
});
