var mR1 = U((aD) => {
    var kDQ = F7A(),
        bDQ = kG(),
        fDQ = wR1(),
        hDQ = UHQ(),
        gDQ = SHQ(),
        uDQ = vHQ(),
        mDQ = uHQ(),
        dDQ = jDQ(),
        pDQ = vDQ(),
        cDQ = Zl();
    class _$A extends Uint8Array {
        static fromString(A, Q = "utf-8") {
            if (typeof A === "string") {
                if (Q === "base64") return _$A.mutate(kDQ.fromBase64(A));
                return _$A.mutate(bDQ.fromUtf8(A))
            }
            throw Error(`Unsupported conversion from ${typeof A} to Uint8ArrayBlobAdapter.`)
        }
        static mutate(A) {
            return Object.setPrototypeOf(A, _$A.prototype), A
        }
        transformToString(A = "utf-8") {
            if (A === "base64") return kDQ.toBase64(this);
            return bDQ.toUtf8(this)
        }
    }
    aD.Uint8ArrayBlobAdapter = _$A;
    Object.keys(fDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return fDQ[A]
            }
        })
    });
    Object.keys(hDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return hDQ[A]
            }
        })
    });
    Object.keys(gDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return gDQ[A]
            }
        })
    });
    Object.keys(uDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return uDQ[A]
            }
        })
    });
    Object.keys(mDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return mDQ[A]
            }
        })
    });
    Object.keys(dDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return dDQ[A]
            }
        })
    });
    Object.keys(pDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return pDQ[A]
            }
        })
    });
    Object.keys(cDQ).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(aD, A)) Object.defineProperty(aD, A, {
            enumerable: !0,
            get: function() {
                return cDQ[A]
            }
        })
    })
});
