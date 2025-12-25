var kG1 = U((_V2) => {
    Object.defineProperty(_V2, "__esModule", {
        value: !0
    });
    _V2.getOtlpEncoder = _V2.encodeAsString = _V2.encodeAsLongBits = _V2.toLongBits = _V2.hrTimeToNanos = void 0;
    var vH5 = O3(),
        UX0 = NV2();

    function wX0(A) {
        let Q = BigInt(1e9);
        return BigInt(Math.trunc(A[0])) * Q + BigInt(Math.trunc(A[1]))
    }
    _V2.hrTimeToNanos = wX0;

    function OV2(A) {
        let Q = Number(BigInt.asUintN(32, A)),
            B = Number(BigInt.asUintN(32, A >> BigInt(32)));
        return {
            low: Q,
            high: B
        }
    }
    _V2.toLongBits = OV2;

    function qX0(A) {
        let Q = wX0(A);
        return OV2(Q)
    }
    _V2.encodeAsLongBits = qX0;

    function MV2(A) {
        return wX0(A).toString()
    }
    _V2.encodeAsString = MV2;
    var kH5 = typeof BigInt < "u" ? MV2 : vH5.hrTimeToNanoseconds;

    function LV2(A) {
        return A
    }

    function RV2(A) {
        if (A === void 0) return;
        return (0, UX0.hexToBinary)(A)
    }
    var bH5 = {
        encodeHrTime: qX0,
        encodeSpanContext: UX0.hexToBinary,
        encodeOptionalSpanContext: RV2
    };

    function fH5(A) {
        if (A === void 0) return bH5;
        let Q = A.useLongBits ?? !0,
            B = A.useHex ?? !1;
        return {
            encodeHrTime: Q ? qX0 : kH5,
            encodeSpanContext: B ? LV2 : UX0.hexToBinary,
            encodeOptionalSpanContext: B ? LV2 : RV2
        }
    }
    _V2.getOtlpEncoder = fH5
});
