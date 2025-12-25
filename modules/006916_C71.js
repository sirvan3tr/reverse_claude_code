var C71 = U((BIZ, a72) => {
    var $75 = Tk();
    class n72 extends $75 {
        constructor(A, Q) {
            super(A);
            this.posTracker = null, this.onParseError = Q.onParseError
        }
        _setErrorLocation(A) {
            A.startLine = A.endLine = this.posTracker.line, A.startCol = A.endCol = this.posTracker.col, A.startOffset = A.endOffset = this.posTracker.offset
        }
        _reportError(A) {
            let Q = {
                code: A,
                startLine: -1,
                startCol: -1,
                startOffset: -1,
                endLine: -1,
                endCol: -1,
                endOffset: -1
            };
            this._setErrorLocation(Q), this.onParseError(Q)
        }
        _getOverriddenMethods(A) {
            return {
                _err(Q) {
                    A._reportError(Q)
                }
            }
        }
    }
    a72.exports = n72
});
