var md0 = U((N_7, ud0) => {
    var {
        PassThrough: pp9
    } = LA("stream");
    ud0.exports = function() {
        var A = [],
            Q = new pp9({
                objectMode: !0
            });
        return Q.setMaxListeners(0), Q.add = B, Q.isEmpty = G, Q.on("unpipe", Z), Array.prototype.slice.call(arguments).forEach(B), Q;

        function B(Y) {
            if (Array.isArray(Y)) return Y.forEach(B), this;
            return A.push(Y), Y.once("end", Z.bind(null, Y)), Y.once("error", Q.emit.bind(Q, "error")), Y.pipe(Q, {
                end: !1
            }), this
        }

        function G() {
            return A.length == 0
        }

        function Z(Y) {
            if (A = A.filter(function(J) {
                    return J !== Y
                }), !A.length && Q.readable) Q.end()
        }
    }
});
