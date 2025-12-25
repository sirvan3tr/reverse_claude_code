var JN1 = U((z9Q) => {
    Object.defineProperty(z9Q, "__esModule", {
        value: !0
    });
    var H84 = LE(),
        IdA = H84.getGlobalObject();

    function D84() {
        let A = IdA.chrome,
            Q = A && A.app && A.app.runtime,
            B = "history" in IdA && !!IdA.history.pushState && !!IdA.history.replaceState;
        return !Q && B
    }
    z9Q.supportsHistory = D84
});
