var s72 = U((GIZ, r72) => {
    var U75 = C71(),
        w75 = GY0(),
        q75 = Tk();
    class o72 extends U75 {
        constructor(A, Q) {
            super(A, Q);
            this.posTracker = q75.install(A, w75), this.lastErrOffset = -1
        }
        _reportError(A) {
            if (this.lastErrOffset !== this.posTracker.offset) this.lastErrOffset = this.posTracker.offset, super._reportError(A)
        }
    }
    r72.exports = o72
});
