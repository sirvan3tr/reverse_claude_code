var heB = U((Rw, E30) => {
    Object.defineProperty(Rw, "__esModule", {
        value: !0
    });
    Rw.MissingRefError = Rw.ValidationError = Rw.CodeGen = Rw.Name = Rw.nil = Rw.stringify = Rw.str = Rw._ = Rw.KeywordCxt = Rw.Ajv = void 0;
    var to3 = usB(),
        eo3 = jeB(),
        Ar3 = keB(),
        feB = beB(),
        Qr3 = ["/properties"],
        G81 = "http://json-schema.org/draft-07/schema";
    class KTA extends to3.default {
        _addVocabularies() {
            if (super._addVocabularies(), eo3.default.forEach((A) => this.addVocabulary(A)), this.opts.discriminator) this.addKeyword(Ar3.default)
        }
        _addDefaultMetaSchema() {
            if (super._addDefaultMetaSchema(), !this.opts.meta) return;
            let A = this.opts.$data ? this.$dataMetaSchema(feB, Qr3) : feB;
            this.addMetaSchema(A, G81, !1), this.refs["http://json-schema.org/schema"] = G81
        }
        defaultMeta() {
            return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(G81) ? G81 : void 0)
        }
    }
    Rw.Ajv = KTA;
    E30.exports = Rw = KTA;
    E30.exports.Ajv = KTA;
    Object.defineProperty(Rw, "__esModule", {
        value: !0
    });
    Rw.default = KTA;
    var Br3 = tjA();
    Object.defineProperty(Rw, "KeywordCxt", {
        enumerable: !0,
        get: function() {
            return Br3.KeywordCxt
        }
    });
    var nIA = m8();
    Object.defineProperty(Rw, "_", {
        enumerable: !0,
        get: function() {
            return nIA._
        }
    });
    Object.defineProperty(Rw, "str", {
        enumerable: !0,
        get: function() {
            return nIA.str
        }
    });
    Object.defineProperty(Rw, "stringify", {
        enumerable: !0,
        get: function() {
            return nIA.stringify
        }
    });
    Object.defineProperty(Rw, "nil", {
        enumerable: !0,
        get: function() {
            return nIA.nil
        }
    });
    Object.defineProperty(Rw, "Name", {
        enumerable: !0,
        get: function() {
            return nIA.Name
        }
    });
    Object.defineProperty(Rw, "CodeGen", {
        enumerable: !0,
        get: function() {
            return nIA.CodeGen
        }
    });
    var Gr3 = g61();
    Object.defineProperty(Rw, "ValidationError", {
        enumerable: !0,
        get: function() {
            return Gr3.default
        }
    });
    var Zr3 = ejA();
    Object.defineProperty(Rw, "MissingRefError", {
        enumerable: !0,
        get: function() {
            return Zr3.default
        }
    })
});
