var q10 = U((ffG, pbB) => {
    var MN3 = LA("buffer").Buffer;
    pbB.exports = function(Q) {
        if (typeof Q === "string") return Q;
        if (typeof Q === "number" || MN3.isBuffer(Q)) return Q.toString();
        return JSON.stringify(Q)
    }
});
