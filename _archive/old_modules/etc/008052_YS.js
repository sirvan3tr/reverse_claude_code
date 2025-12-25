var YS = U((Gk5) => {
    var {
        Ono: WS2
    } = Ur(), {
        stripHash: KS2,
        toFileSystemPath: rv5
    } = G_(), wr = Gk5.JSONParserError = class extends Error {
        constructor(Q, B) {
            super();
            this.code = "EUNKNOWN", this.message = Q, this.source = B, this.path = null, WS2.extend(this)
        }
        get footprint() {
            return `${this.path}+${this.source}+${this.code}+${this.message}`
        }
    };
    qr(wr);
    var VS2 = Gk5.JSONParserErrorGroup = class A extends Error {
        constructor(Q) {
            super();
            this.files = Q, this.message = `${this.errors.length} error${this.errors.length>1?"s":""} occurred while reading '${rv5(Q.$refs._root$Ref.path)}'`, WS2.extend(this)
        }
        static getParserErrors(Q) {
            let B = [];
            for (let G of Object.values(Q.$refs._$refs))
                if (G.errors) B.push(...G.errors);
            return B
        }
        get errors() {
            return A.getParserErrors(this.files)
        }
    };
    qr(VS2);
    var sv5 = Gk5.ParserError = class extends wr {
        constructor(Q, B) {
            super(`Error parsing ${B}: ${Q}`, B);
            this.code = "EPARSER"
        }
    };
    qr(sv5);
    var tv5 = Gk5.UnmatchedParserError = class extends wr {
        constructor(Q) {
            super(`Could not find parser for "${Q}"`, Q);
            this.code = "EUNMATCHEDPARSER"
        }
    };
    qr(tv5);
    var ev5 = Gk5.ResolverError = class extends wr {
        constructor(Q, B) {
            super(Q.message || `Error reading file "${B}"`, B);
            if (this.code = "ERESOLVER", "code" in Q) this.ioErrorCode = String(Q.code)
        }
    };
    qr(ev5);
    var Ak5 = Gk5.UnmatchedResolverError = class extends wr {
        constructor(Q) {
            super(`Could not find resolver for "${Q}"`, Q);
            this.code = "EUNMATCHEDRESOLVER"
        }
    };
    qr(Ak5);
    var Qk5 = Gk5.MissingPointerError = class extends wr {
        constructor(Q, B) {
            super(`Token "${Q}" does not exist.`, KS2(B));
            this.code = "EMISSINGPOINTER"
        }
    };
    qr(Qk5);
    var Bk5 = Gk5.InvalidPointerError = class extends wr {
        constructor(Q, B) {
            super(`Invalid $ref pointer "${Q}". Pointers must begin with "#/"`, KS2(B));
            this.code = "EINVALIDPOINTER"
        }
    };
    qr(Bk5);

    function qr(A) {
        Object.defineProperty(A.prototype, "name", {
            value: A.name,
            enumerable: !0
        })
    }
    Gk5.isHandledError = function(A) {
        return A instanceof wr || A instanceof VS2
    };
    Gk5.normalizeError = function(A) {
        if (A.path === null) A.path = [];
        return A
    }
});
