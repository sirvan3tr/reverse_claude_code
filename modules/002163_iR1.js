var iR1 = U((Md4) => {
    var _FQ = RFQ(),
        PE = Array.from({
            length: 256
        }, (A, Q) => Q.toString(16).padStart(2, "0")),
        Od4 = () => {
            if (_FQ.randomUUID) return _FQ.randomUUID();
            let A = new Uint8Array(16);
            return crypto.getRandomValues(A), A[6] = A[6] & 15 | 64, A[8] = A[8] & 63 | 128, PE[A[0]] + PE[A[1]] + PE[A[2]] + PE[A[3]] + "-" + PE[A[4]] + PE[A[5]] + "-" + PE[A[6]] + PE[A[7]] + "-" + PE[A[8]] + PE[A[9]] + "-" + PE[A[10]] + PE[A[11]] + PE[A[12]] + PE[A[13]] + PE[A[14]] + PE[A[15]]
        };
    Md4.v4 = Od4
});
