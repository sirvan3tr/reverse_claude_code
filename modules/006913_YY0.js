var YY0 = U((eXZ, g72) => {
    var f72 = Tk(),
        ZY0 = gPA(),
        D75 = GY0();
    class h72 extends f72 {
        constructor(A) {
            super(A);
            this.tokenizer = A, this.posTracker = f72.install(A.preprocessor, D75), this.currentAttrLocation = null, this.ctLoc = null
        }
        _getCurrentLocation() {
            return {
                startLine: this.posTracker.line,
                startCol: this.posTracker.col,
                startOffset: this.posTracker.offset,
                endLine: -1,
                endCol: -1,
                endOffset: -1
            }
        }
        _attachCurrentAttrLocationInfo() {
            this.currentAttrLocation.endLine = this.posTracker.line, this.currentAttrLocation.endCol = this.posTracker.col, this.currentAttrLocation.endOffset = this.posTracker.offset;
            let A = this.tokenizer.currentToken,
                Q = this.tokenizer.currentAttr;
            if (!A.location.attrs) A.location.attrs = Object.create(null);
            A.location.attrs[Q.name] = this.currentAttrLocation
        }
        _getOverriddenMethods(A, Q) {
            let B = {
                _createStartTagToken() {
                    Q._createStartTagToken.call(this), this.currentToken.location = A.ctLoc
                },
                _createEndTagToken() {
                    Q._createEndTagToken.call(this), this.currentToken.location = A.ctLoc
                },
                _createCommentToken() {
                    Q._createCommentToken.call(this), this.currentToken.location = A.ctLoc
                },
                _createDoctypeToken(G) {
                    Q._createDoctypeToken.call(this, G), this.currentToken.location = A.ctLoc
                },
                _createCharacterToken(G, Z) {
                    Q._createCharacterToken.call(this, G, Z), this.currentCharacterToken.location = A.ctLoc
                },
                _createEOFToken() {
                    Q._createEOFToken.call(this), this.currentToken.location = A._getCurrentLocation()
                },
                _createAttr(G) {
                    Q._createAttr.call(this, G), A.currentAttrLocation = A._getCurrentLocation()
                },
                _leaveAttrName(G) {
                    Q._leaveAttrName.call(this, G), A._attachCurrentAttrLocationInfo()
                },
                _leaveAttrValue(G) {
                    Q._leaveAttrValue.call(this, G), A._attachCurrentAttrLocationInfo()
                },
                _emitCurrentToken() {
                    let G = this.currentToken.location;
                    if (this.currentCharacterToken) this.currentCharacterToken.location.endLine = G.startLine, this.currentCharacterToken.location.endCol = G.startCol, this.currentCharacterToken.location.endOffset = G.startOffset;
                    if (this.currentToken.type === ZY0.EOF_TOKEN) G.endLine = G.startLine, G.endCol = G.startCol, G.endOffset = G.startOffset;
                    else G.endLine = A.posTracker.line, G.endCol = A.posTracker.col + 1, G.endOffset = A.posTracker.offset + 1;
                    Q._emitCurrentToken.call(this)
                },
                _emitCurrentCharacterToken() {
                    let G = this.currentCharacterToken && this.currentCharacterToken.location;
                    if (G && G.endOffset === -1) G.endLine = A.posTracker.line, G.endCol = A.posTracker.col, G.endOffset = A.posTracker.offset;
                    Q._emitCurrentCharacterToken.call(this)
                }
            };
            return Object.keys(ZY0.MODE).forEach((G) => {
                let Z = ZY0.MODE[G];
                B[Z] = function(Y) {
                    A.ctLoc = A._getCurrentLocation(), Q[Z].call(this, Y)
                }
            }), B
        }
    }
    g72.exports = h72
});
