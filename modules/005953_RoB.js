var RoB = U((Nw, N80) => {
    Object.defineProperty(Nw, "__esModule", {
        value: !0
    });
    Nw.MissingRefError = Nw.ValidationError = Nw.CodeGen = Nw.Name = Nw.nil = Nw.stringify = Nw.str = Nw._ = Nw.KeywordCxt = Nw.Ajv = void 0;
    var _d3 = jnB(),
        jd3 = zoB(),
        Td3 = LoB(),
        MoB = OoB(),
        Pd3 = ["/properties"],
        O61 = "http://json-schema.org/draft-07/schema";
    class pjA extends _d3.default {
        _addVocabularies() {
            if (super._addVocabularies(), jd3.default.forEach((A) => this.addVocabulary(A)), this.opts.discriminator) this.addKeyword(Td3.default)
        }
        _addDefaultMetaSchema() {
            if (super._addDefaultMetaSchema(), !this.opts.meta) return;
            let A = this.opts.$data ? this.$dataMetaSchema(MoB, Pd3) : MoB;
            this.addMetaSchema(A, O61, !1), this.refs["http://json-schema.org/schema"] = O61
        }
        defaultMeta() {
            return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(O61) ? O61 : void 0)
        }
    }
    Nw.Ajv = pjA;
    N80.exports = Nw = pjA;
    N80.exports.Ajv = pjA;
    Object.defineProperty(Nw, "__esModule", {
        value: !0
    });
    Nw.default = pjA;
    var Sd3 = PjA();
    Object.defineProperty(Nw, "KeywordCxt", {
        enumerable: !0,
        get: function() {
            return Sd3.KeywordCxt
        }
    });
    var fIA = P3();
    Object.defineProperty(Nw, "_", {
        enumerable: !0,
        get: function() {
            return fIA._
        }
    });
    Object.defineProperty(Nw, "str", {
        enumerable: !0,
        get: function() {
            return fIA.str
        }
    });
    Object.defineProperty(Nw, "stringify", {
        enumerable: !0,
        get: function() {
            return fIA.stringify
        }
    });
    Object.defineProperty(Nw, "nil", {
        enumerable: !0,
        get: function() {
            return fIA.nil
        }
    });
    Object.defineProperty(Nw, "Name", {
        enumerable: !0,
        get: function() {
            return fIA.Name
        }
    });
    Object.defineProperty(Nw, "CodeGen", {
        enumerable: !0,
        get: function() {
            return fIA.CodeGen
        }
    });
    var xd3 = G61();
    Object.defineProperty(Nw, "ValidationError", {
        enumerable: !0,
        get: function() {
            return xd3.default
        }
    });
    var yd3 = SjA();
    Object.defineProperty(Nw, "MissingRefError", {
        enumerable: !0,
        get: function() {
            return yd3.default
        }
    })
});
