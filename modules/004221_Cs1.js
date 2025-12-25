var Cs1 = U(($LG, NTB) => {
    var VE3 = LA("buffer").Buffer;
    NTB.exports = function(Q) {
        if (typeof Q === "string") return Q;
        if (typeof Q === "number" || VE3.isBuffer(Q)) return Q.toString();
        return JSON.stringify(Q)
    }
});
