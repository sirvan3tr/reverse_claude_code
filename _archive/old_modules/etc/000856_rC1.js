var rC1 = U((sM7, nu0) => {
    var w3A = 1000,
        q3A = w3A * 60,
        N3A = q3A * 60,
        ot = N3A * 24,
        Rm9 = ot * 7,
        _m9 = ot * 365.25;
    nu0.exports = function(A, Q) {
        Q = Q || {};
        var B = typeof A;
        if (B === "string" && A.length > 0) return jm9(A);
        else if (B === "number" && isFinite(A)) return Q.long ? Pm9(A) : Tm9(A);
        throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(A))
    };

    function jm9(A) {
        if (A = String(A), A.length > 100) return;
        var Q = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(A);
        if (!Q) return;
        var B = parseFloat(Q[1]),
            G = (Q[2] || "ms").toLowerCase();
        switch (G) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
                return B * _m9;
            case "weeks":
            case "week":
            case "w":
                return B * Rm9;
            case "days":
            case "day":
            case "d":
                return B * ot;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
                return B * N3A;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
                return B * q3A;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
                return B * w3A;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
                return B;
            default:
                return
        }
    }

    function Tm9(A) {
        var Q = Math.abs(A);
        if (Q >= ot) return Math.round(A / ot) + "d";
        if (Q >= N3A) return Math.round(A / N3A) + "h";
        if (Q >= q3A) return Math.round(A / q3A) + "m";
        if (Q >= w3A) return Math.round(A / w3A) + "s";
        return A + "ms"
    }

    function Pm9(A) {
        var Q = Math.abs(A);
        if (Q >= ot) return mgA(A, Q, ot, "day");
        if (Q >= N3A) return mgA(A, Q, N3A, "hour");
        if (Q >= q3A) return mgA(A, Q, q3A, "minute");
        if (Q >= w3A) return mgA(A, Q, w3A, "second");
        return A + " ms"
    }

    function mgA(A, Q, B, G) {
        var Z = Q >= B * 1.5;
        return Math.round(A / B) + " " + G + (Z ? "s" : "")
    }
});
