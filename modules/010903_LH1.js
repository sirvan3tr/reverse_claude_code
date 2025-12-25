var LH1 = U((H67) => {
    H67.L = {
        bit: 1
    };
    H67.M = {
        bit: 0
    };
    H67.Q = {
        bit: 3
    };
    H67.H = {
        bit: 2
    };

    function V67(A) {
        if (typeof A !== "string") throw Error("Param is not a string");
        switch (A.toLowerCase()) {
            case "l":
            case "low":
                return H67.L;
            case "m":
            case "medium":
                return H67.M;
            case "q":
            case "quartile":
                return H67.Q;
            case "h":
            case "high":
                return H67.H;
            default:
                throw Error("Unknown EC Level: " + A)
        }
    }
    H67.isValid = function(Q) {
        return Q && typeof Q.bit < "u" && Q.bit >= 0 && Q.bit < 4
    };
    H67.from = function(Q, B) {
        if (H67.isValid(Q)) return Q;
        try {
            return V67(Q)
        } catch (G) {
            return B
        }
    }
});
