var $G9 = U((WtY, CG9) => {
    var a87 = LA("util"),
        zG9 = zL0(),
        o87 = UL0(),
        r87 = CG9.exports = function(A) {
            zG9.call(this);
            let Q = [],
                B = this;
            this._filter = new o87(A, {
                read: this.read.bind(this),
                write: function(G) {
                    Q.push(G)
                },
                complete: function() {
                    B.emit("complete", Buffer.concat(Q))
                }
            }), this._filter.start()
        };
    a87.inherits(r87, zG9)
});
