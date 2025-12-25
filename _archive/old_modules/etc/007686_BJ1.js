var BJ1 = U((Q_2, B_2) => {
    (function() {
        var A, Q, B;
        A = MW(), Q = QyA(), B_2.exports = B = class extends Q {
            constructor(Z, Y) {
                super(Z);
                if (Y == null) throw Error("Missing comment text. " + this.debugInfo());
                this.name = "#comment", this.type = A.Comment, this.value = this.stringify.comment(Y)
            }
            clone() {
                return Object.create(this)
            }
            toString(Z) {
                return this.options.writer.comment(this, this.options.writer.filterOptions(Z))
            }
        }
    }).call(Q_2)
});
