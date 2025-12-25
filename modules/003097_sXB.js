var sXB = U((FZG, rXB) => {
    var DZG = xtA(),
        {
            Duplex: Cs8
        } = LA("stream");

    function aXB(A) {
        A.emit("close")
    }

    function $s8() {
        if (!this.destroyed && this._writableState.finished) this.destroy()
    }

    function oXB(A) {
        if (this.removeListener("error", oXB), this.destroy(), this.listenerCount("error") === 0) this.emit("error", A)
    }

    function Us8(A, Q) {
        let B = !0,
            G = new Cs8({
                ...Q,
                autoDestroy: !1,
                emitClose: !1,
                objectMode: !1,
                writableObjectMode: !1
            });
        return A.on("message", function(Y, J) {
            let X = !J && G._readableState.objectMode ? Y.toString() : Y;
            if (!G.push(X)) A.pause()
        }), A.once("error", function(Y) {
            if (G.destroyed) return;
            B = !1, G.destroy(Y)
        }), A.once("close", function() {
            if (G.destroyed) return;
            G.push(null)
        }), G._destroy = function(Z, Y) {
            if (A.readyState === A.CLOSED) {
                Y(Z), process.nextTick(aXB, G);
                return
            }
            let J = !1;
            if (A.once("error", function(I) {
                    J = !0, Y(I)
                }), A.once("close", function() {
                    if (!J) Y(Z);
                    process.nextTick(aXB, G)
                }), B) A.terminate()
        }, G._final = function(Z) {
            if (A.readyState === A.CONNECTING) {
                A.once("open", function() {
                    G._final(Z)
                });
                return
            }
            if (A._socket === null) return;
            if (A._socket._writableState.finished) {
                if (Z(), G._readableState.endEmitted) G.destroy()
            } else A._socket.once("finish", function() {
                Z()
            }), A.close()
        }, G._read = function() {
            if (A.isPaused) A.resume()
        }, G._write = function(Z, Y, J) {
            if (A.readyState === A.CONNECTING) {
                A.once("open", function() {
                    G._write(Z, Y, J)
                });
                return
            }
            A.send(Z, J)
        }, G.on("end", $s8), G.on("error", oXB), G
    }
    rXB.exports = Us8
});
