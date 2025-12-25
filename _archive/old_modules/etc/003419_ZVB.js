var ZVB = U((nWG, GVB) => {
    var BVB = () => process.platform === "linux",
        PeA = null,
        JA3 = () => {
            if (!PeA)
                if (BVB() && process.report) {
                    let A = process.report.excludeNetwork;
                    process.report.excludeNetwork = !0, PeA = process.report.getReport(), process.report.excludeNetwork = A
                } else PeA = {};
            return PeA
        };
    GVB.exports = {
        isLinux: BVB,
        getReport: JA3
    }
});
