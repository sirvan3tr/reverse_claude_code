var sh2 = U((ClZ, rh2) => {
    var Pl5 = XI1(),
        Sl5 = Tz0();
    rh2.exports = pz0;

    function pz0(A, Q) {
        this._window = A, this._href = Q
    }
    pz0.prototype = Object.create(Sl5.prototype, {
        constructor: {
            value: pz0
        },
        href: {
            get: function() {
                return this._href
            },
            set: function(A) {
                this.assign(A)
            }
        },
        assign: {
            value: function(A) {
                var Q = new Pl5(this._href),
                    B = Q.resolve(A);
                this._href = B
            }
        },
        replace: {
            value: function(A) {
                this.assign(A)
            }
        },
        reload: {
            value: function() {
                this.assign(this.href)
            }
        },
        toString: {
            value: function() {
                return this.href
            }
        }
    })
});
