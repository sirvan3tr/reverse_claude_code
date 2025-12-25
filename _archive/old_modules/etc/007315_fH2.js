var fH2 = U((kH2) => {
    Object.defineProperty(kH2, "__esModule", {
        value: !0
    });
    kH2.parseRetryAfterToMills = kH2.isExportRetryable = void 0;

    function WF5(A) {
        return [429, 502, 503, 504].includes(A)
    }
    kH2.isExportRetryable = WF5;

    function KF5(A) {
        if (A == null) return;
        let Q = Number.parseInt(A, 10);
        if (Number.isInteger(Q)) return Q > 0 ? Q * 1000 : -1;
        let B = new Date(A).getTime() - Date.now();
        if (B >= 0) return B;
        return 0
    }
    kH2.parseRetryAfterToMills = KF5
});
