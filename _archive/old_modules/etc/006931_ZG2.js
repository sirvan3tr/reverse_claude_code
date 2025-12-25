var ZG2 = U((YIZ, GG2) => {
    var M75 = C71(),
        R75 = AG2(),
        _75 = YY0(),
        QG2 = Tk();
    class BG2 extends M75 {
        constructor(A, Q) {
            super(A, Q);
            this.opts = Q, this.ctLoc = null, this.locBeforeToken = !1
        }
        _setErrorLocation(A) {
            if (this.ctLoc) A.startLine = this.ctLoc.startLine, A.startCol = this.ctLoc.startCol, A.startOffset = this.ctLoc.startOffset, A.endLine = this.locBeforeToken ? this.ctLoc.startLine : this.ctLoc.endLine, A.endCol = this.locBeforeToken ? this.ctLoc.startCol : this.ctLoc.endCol, A.endOffset = this.locBeforeToken ? this.ctLoc.startOffset : this.ctLoc.endOffset
        }
        _getOverriddenMethods(A, Q) {
            return {
                _bootstrap(B, G) {
                    Q._bootstrap.call(this, B, G), QG2.install(this.tokenizer, R75, A.opts), QG2.install(this.tokenizer, _75)
                },
                _processInputToken(B) {
                    A.ctLoc = B.location, Q._processInputToken.call(this, B)
                },
                _err(B, G) {
                    A.locBeforeToken = G && G.beforeToken, A._reportError(B)
                }
            }
        }
    }
    GG2.exports = BG2
});
