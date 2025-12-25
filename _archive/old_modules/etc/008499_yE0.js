var yE0 = U((NcZ, Gb2) => {
    var Bb2 = dHA();
    Gb2.exports = xE0;

    function xE0() {
        Bb2.call(this), this.view = null, this.detail = 0
    }
    xE0.prototype = Object.create(Bb2.prototype, {
        constructor: {
            value: xE0
        },
        initUIEvent: {
            value: function(A, Q, B, G, Z) {
                this.initEvent(A, Q, B), this.view = G, this.detail = Z
            }
        }
    })
});
