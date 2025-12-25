var J4Q = U((Y4Q) => {
    Object.defineProperty(Y4Q, "__esModule", {
        value: !0
    });
    var G4Q = ["fatal", "error", "warning", "log", "info", "debug"];

    function W54(A) {
        return Z4Q(A)
    }

    function Z4Q(A) {
        return A === "warn" ? "warning" : G4Q.includes(A) ? A : "log"
    }
    Y4Q.severityFromString = W54;
    Y4Q.severityLevelFromString = Z4Q;
    Y4Q.validSeverityLevels = G4Q
});
