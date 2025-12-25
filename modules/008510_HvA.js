var HvA = U((ccZ, Hf2) => {
    Hf2.exports = YI1;
    var Vf2 = Vz0(),
        Kf2 = jI(),
        Fc5 = BI1(),
        Ec5 = Gz0();

    function YI1() {
        Vf2.call(this)
    }
    YI1.prototype = Object.create(Vf2.prototype, {
        substringData: {
            value: function(Q, B) {
                if (arguments.length < 2) throw TypeError("Not enough arguments");
                if (Q = Q >>> 0, B = B >>> 0, Q > this.data.length || Q < 0 || B < 0) Kf2.IndexSizeError();
                return this.data.substring(Q, Q + B)
            }
        },
        appendData: {
            value: function(Q) {
                if (arguments.length < 1) throw TypeError("Not enough arguments");
                this.data += String(Q)
            }
        },
        insertData: {
            value: function(Q, B) {
                return this.replaceData(Q, 0, B)
            }
        },
        deleteData: {
            value: function(Q, B) {
                return this.replaceData(Q, B, "")
            }
        },
        replaceData: {
            value: function(Q, B, G) {
                var Z = this.data,
                    Y = Z.length;
                if (Q = Q >>> 0, B = B >>> 0, G = String(G), Q > Y || Q < 0) Kf2.IndexSizeError();
                if (Q + B > Y) B = Y - Q;
                var J = Z.substring(0, Q),
                    X = Z.substring(Q + B);
                this.data = J + G + X
            }
        },
        isEqual: {
            value: function(Q) {
                return this._data === Q._data
            }
        },
        length: {
            get: function() {
                return this.data.length
            }
        }
    });
    Object.defineProperties(YI1.prototype, Fc5);
    Object.defineProperties(YI1.prototype, Ec5)
});
