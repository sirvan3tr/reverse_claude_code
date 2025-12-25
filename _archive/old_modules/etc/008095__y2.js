var _y2 = U((BkZ, Db) => {
    var Ry2 = qS2(),
        ah5 = MD0(),
        YX1 = Jy2(),
        oh5 = Ky2(),
        rh5 = Dy2(),
        sh5 = $y2(),
        THA = G_(),
        {
            JSONParserError: th5,
            InvalidPointerError: eh5,
            MissingPointerError: Ag5,
            ResolverError: Qg5,
            ParserError: Bg5,
            UnmatchedParserError: Gg5,
            UnmatchedResolverError: Zg5,
            isHandledError: Yg5,
            JSONParserErrorGroup: Oy2
        } = YS(),
        XS = Ly2(),
        {
            ono: My2
        } = Ur();
    Db.exports = Hb;
    Db.exports.default = Hb;
    Db.exports.JSONParserError = th5;
    Db.exports.InvalidPointerError = eh5;
    Db.exports.MissingPointerError = Ag5;
    Db.exports.ResolverError = Qg5;
    Db.exports.ParserError = Bg5;
    Db.exports.UnmatchedParserError = Gg5;
    Db.exports.UnmatchedResolverError = Zg5;

    function Hb() {
        this.schema = null, this.$refs = new Ry2
    }
    Hb.parse = function(Q, B, G, Z) {
        let J = new this;
        return J.parse.apply(J, arguments)
    };
    Hb.prototype.parse = async function(Q, B, G, Z) {
        let Y = YX1(arguments),
            J;
        if (!Y.path && !Y.schema) {
            let W = My2(`Expected a file path, URL, or object. Got ${Y.path||Y.schema}`);
            return XS(Y.callback, Promise.reject(W))
        }
        this.schema = null, this.$refs = new Ry2;
        let X = "http";
        if (THA.isFileSystemPath(Y.path)) Y.path = THA.fromFileSystemPath(Y.path), X = "file";
        if (Y.path = THA.resolve(THA.cwd(), Y.path), Y.schema && typeof Y.schema === "object") {
            let W = this.$refs._add(Y.path);
            W.value = Y.schema, W.pathType = X, J = Promise.resolve(Y.schema)
        } else J = ah5(Y.path, this.$refs, Y.options);
        let I = this;
        try {
            let W = await J;
            if (W !== null && typeof W === "object" && !Buffer.isBuffer(W)) return I.schema = W, XS(Y.callback, Promise.resolve(I.schema));
            else if (Y.options.continueOnError) return I.schema = null, XS(Y.callback, Promise.resolve(I.schema));
            else throw My2.syntax(`"${I.$refs._root$Ref.path||W}" is not a valid JSON Schema`)
        } catch (W) {
            if (!Y.options.continueOnError || !Yg5(W)) return XS(Y.callback, Promise.reject(W));
            if (this.$refs._$refs[THA.stripHash(Y.path)]) this.$refs._$refs[THA.stripHash(Y.path)].addError(W);
            return XS(Y.callback, Promise.resolve(null))
        }
    };
    Hb.resolve = function(Q, B, G, Z) {
        let J = new this;
        return J.resolve.apply(J, arguments)
    };
    Hb.prototype.resolve = async function(Q, B, G, Z) {
        let Y = this,
            J = YX1(arguments);
        try {
            return await this.parse(J.path, J.schema, J.options), await oh5(Y, J.options), HF0(Y), XS(J.callback, Promise.resolve(Y.$refs))
        } catch (X) {
            return XS(J.callback, Promise.reject(X))
        }
    };
    Hb.bundle = function(Q, B, G, Z) {
        let J = new this;
        return J.bundle.apply(J, arguments)
    };
    Hb.prototype.bundle = async function(Q, B, G, Z) {
        let Y = this,
            J = YX1(arguments);
        try {
            return await this.resolve(J.path, J.schema, J.options), rh5(Y, J.options), HF0(Y), XS(J.callback, Promise.resolve(Y.schema))
        } catch (X) {
            return XS(J.callback, Promise.reject(X))
        }
    };
    Hb.dereference = function(Q, B, G, Z) {
        let J = new this;
        return J.dereference.apply(J, arguments)
    };
    Hb.prototype.dereference = async function(Q, B, G, Z) {
        let Y = this,
            J = YX1(arguments);
        try {
            return await this.resolve(J.path, J.schema, J.options), sh5(Y, J.options), HF0(Y), XS(J.callback, Promise.resolve(Y.schema))
        } catch (X) {
            return XS(J.callback, Promise.reject(X))
        }
    };

    function HF0(A) {
        if (Oy2.getParserErrors(A).length > 0) throw new Oy2(A)
    }
});
