var iz0 = U((wlZ, Gg2) => {
    var vl5 = qvA(),
        kl5 = bE0(),
        bl5 = sh2(),
        LvA = jI();
    Gg2.exports = LI1;

    function LI1(A) {
        this.document = A || new vl5(null).createHTMLDocument(""), this.document._scripting_enabled = !0, this.document.defaultView = this, this.location = new bl5(this, this.document._address || "about:blank")
    }
    LI1.prototype = Object.create(kl5.prototype, {
        console: {
            value: console
        },
        history: {
            value: {
                back: LvA.nyi,
                forward: LvA.nyi,
                go: LvA.nyi
            }
        },
        navigator: {
            value: eh2()
        },
        window: {
            get: function() {
                return this
            }
        },
        self: {
            get: function() {
                return this
            }
        },
        frames: {
            get: function() {
                return this
            }
        },
        parent: {
            get: function() {
                return this
            }
        },
        top: {
            get: function() {
                return this
            }
        },
        length: {
            value: 0
        },
        frameElement: {
            value: null
        },
        opener: {
            value: null
        },
        onload: {
            get: function() {
                return this._getEventHandler("load")
            },
            set: function(A) {
                this._setEventHandler("load", A)
            }
        },
        getComputedStyle: {
            value: function(Q) {
                return Q.style
            }
        }
    });
    LvA.expose(Qg2(), LI1);
    LvA.expose(lz0(), LI1)
});
