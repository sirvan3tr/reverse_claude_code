var II1 = U((ZlZ, ef2) => {
    var {
        parse: jc5
    } = af2();
    ef2.exports = function(A) {
        let Q = new tf2(A);
        return new Proxy(Q, {
            get: function(G, Z) {
                return Z in G ? G[Z] : G.getPropertyValue(of2(Z))
            },
            has: function(G, Z) {
                return !0
            },
            set: function(G, Z, Y) {
                if (Z in G) G[Z] = Y;
                else G.setProperty(of2(Z), Y ?? void 0);
                return !0
            }
        })
    };

    function of2(A) {
        return A.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
    }

    function tf2(A) {
        this._element = A
    }
    var rf2 = "!important";

    function sf2(A) {
        let Q = {
            property: {},
            priority: {}
        };
        if (!A) return Q;
        let B = jc5(A);
        if (B.length < 2) return Q;
        for (let G = 0; G < B.length; G += 2) {
            let Z = B[G],
                Y = B[G + 1];
            if (Y.endsWith(rf2)) Q.priority[Z] = "important", Y = Y.slice(0, -rf2.length).trim();
            Q.property[Z] = Y
        }
        return Q
    }
    var rHA = {};
    tf2.prototype = Object.create(Object.prototype, {
        _parsed: {
            get: function() {
                if (!this._parsedStyles || this.cssText !== this._lastParsedText) {
                    var A = this.cssText;
                    this._parsedStyles = sf2(A), this._lastParsedText = A, delete this._names
                }
                return this._parsedStyles
            }
        },
        _serialize: {
            value: function() {
                var A = this._parsed,
                    Q = "";
                for (var B in A.property) {
                    if (Q) Q += " ";
                    if (Q += B + ": " + A.property[B], A.priority[B]) Q += " !" + A.priority[B];
                    Q += ";"
                }
                this.cssText = Q, this._lastParsedText = Q, delete this._names
            }
        },
        cssText: {
            get: function() {
                return this._element.getAttribute("style")
            },
            set: function(A) {
                this._element.setAttribute("style", A)
            }
        },
        length: {
            get: function() {
                if (!this._names) this._names = Object.getOwnPropertyNames(this._parsed.property);
                return this._names.length
            }
        },
        item: {
            value: function(A) {
                if (!this._names) this._names = Object.getOwnPropertyNames(this._parsed.property);
                return this._names[A]
            }
        },
        getPropertyValue: {
            value: function(A) {
                return A = A.toLowerCase(), this._parsed.property[A] || ""
            }
        },
        getPropertyPriority: {
            value: function(A) {
                return A = A.toLowerCase(), this._parsed.priority[A] || ""
            }
        },
        setProperty: {
            value: function(A, Q, B) {
                if (A = A.toLowerCase(), Q === null || Q === void 0) Q = "";
                if (B === null || B === void 0) B = "";
                if (Q !== rHA) Q = "" + Q;
                if (Q = Q.trim(), Q === "") {
                    this.removeProperty(A);
                    return
                }
                if (B !== "" && B !== rHA && !/^important$/i.test(B)) return;
                var G = this._parsed;
                if (Q === rHA) {
                    if (!G.property[A]) return;
                    if (B !== "") G.priority[A] = "important";
                    else delete G.priority[A]
                } else {
                    if (Q.indexOf(";") !== -1) return;
                    var Z = sf2(A + ":" + Q);
                    if (Object.getOwnPropertyNames(Z.property).length === 0) return;
                    if (Object.getOwnPropertyNames(Z.priority).length !== 0) return;
                    for (var Y in Z.property)
                        if (G.property[Y] = Z.property[Y], B === rHA) continue;
                        else if (B !== "") G.priority[Y] = "important";
                    else if (G.priority[Y]) delete G.priority[Y]
                }
                this._serialize()
            }
        },
        setPropertyValue: {
            value: function(A, Q) {
                return this.setProperty(A, Q, rHA)
            }
        },
        setPropertyPriority: {
            value: function(A, Q) {
                return this.setProperty(A, rHA, Q)
            }
        },
        removeProperty: {
            value: function(A) {
                A = A.toLowerCase();
                var Q = this._parsed;
                if (A in Q.property) delete Q.property[A], delete Q.priority[A], this._serialize()
            }
        }
    })
});
