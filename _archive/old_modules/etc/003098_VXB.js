var VXB = U((BZG, KXB) => {
    var IXB = Symbol("kDone"),
        yc1 = Symbol("kRun");
    class WXB {
        constructor(A) {
            this[IXB] = () => {
                this.pending--, this[yc1]()
            }, this.concurrency = A || 1 / 0, this.jobs = [], this.pending = 0
        }
        add(A) {
            this.jobs.push(A), this[yc1]()
        } [yc1]() {
            if (this.pending === this.concurrency) return;
            if (this.jobs.length) {
                let A = this.jobs.shift();
                this.pending++, A(this[IXB])
            }
        }
    }
    KXB.exports = WXB
});
