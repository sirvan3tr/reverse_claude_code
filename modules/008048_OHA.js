var OHA = U((OvZ, xS2) => {
    function SS2(A, Q) {
        var B = "",
            G = A.reason || "(unknown reason)";
        if (!A.mark) return G;
        if (A.mark.name) B += 'in "' + A.mark.name + '" ';
        if (B += "(" + (A.mark.line + 1) + ":" + (A.mark.column + 1) + ")", !Q && A.mark.snippet) B += `

` + A.mark.snippet;
        return G + " " + B
    }

    function EyA(A, Q) {
        if (Error.call(this), this.name = "YAMLException", this.reason = A, this.mark = Q, this.message = SS2(this, !1), Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
        else this.stack = Error().stack || ""
    }
    EyA.prototype = Object.create(Error.prototype);
    EyA.prototype.constructor = EyA;
    EyA.prototype.toString = function(Q) {
        return this.name + ": " + SS2(this, Q)
    };
    xS2.exports = EyA
});
