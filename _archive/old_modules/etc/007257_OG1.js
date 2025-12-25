var OG1 = U((RW2) => {
    Object.defineProperty(RW2, "__esModule", {
        value: !0
    });
    RW2.ExactPredicate = RW2.PatternPredicate = void 0;
    var OV5 = /[\^$\\.+?()[\]{}|]/g;
    class iJ0 {
        _matchAll;
        _regexp;
        constructor(A) {
            if (A === "*") this._matchAll = !0, this._regexp = /.*/;
            else this._matchAll = !1, this._regexp = new RegExp(iJ0.escapePattern(A))
        }
        match(A) {
            if (this._matchAll) return !0;
            return this._regexp.test(A)
        }
        static escapePattern(A) {
            return `^${A.replace(OV5,"\\$&").replace("*",".*")}$`
        }
        static hasWildcard(A) {
            return A.includes("*")
        }
    }
    RW2.PatternPredicate = iJ0;
    class MW2 {
        _matchAll;
        _pattern;
        constructor(A) {
            this._matchAll = A === void 0, this._pattern = A
        }
        match(A) {
            if (this._matchAll) return !0;
            if (A === this._pattern) return !0;
            return !1
        }
    }
    RW2.ExactPredicate = MW2
});
