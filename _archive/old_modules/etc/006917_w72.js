var w72 = U((pXZ, U72) => {
    var qKA = D71(),
        eZ0 = F71(),
        L2A = qKA.CODE_POINTS;
    class $72 {
        constructor() {
            this.html = null, this.pos = -1, this.lastGapPos = -1, this.lastCharPos = -1, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = 65536
        }
        _err() {}
        _addGap() {
            this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos
        }
        _processSurrogate(A) {
            if (this.pos !== this.lastCharPos) {
                let Q = this.html.charCodeAt(this.pos + 1);
                if (qKA.isSurrogatePair(Q)) return this.pos++, this._addGap(), qKA.getSurrogatePairCodePoint(A, Q)
            } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, L2A.EOF;
            return this._err(eZ0.surrogateInInputStream), A
        }
        dropParsedChunk() {
            if (this.pos > this.bufferWaterline) this.lastCharPos -= this.pos, this.html = this.html.substring(this.pos), this.pos = 0, this.lastGapPos = -1, this.gapStack = []
        }
        write(A, Q) {
            if (this.html) this.html += A;
            else this.html = A;
            this.lastCharPos = this.html.length - 1, this.endOfChunkHit = !1, this.lastChunkWritten = Q
        }
        insertHtmlAtCurrentPos(A) {
            this.html = this.html.substring(0, this.pos + 1) + A + this.html.substring(this.pos + 1, this.html.length), this.lastCharPos = this.html.length - 1, this.endOfChunkHit = !1
        }
        advance() {
            if (this.pos++, this.pos > this.lastCharPos) return this.endOfChunkHit = !this.lastChunkWritten, L2A.EOF;
            let A = this.html.charCodeAt(this.pos);
            if (this.skipNextNewLine && A === L2A.LINE_FEED) return this.skipNextNewLine = !1, this._addGap(), this.advance();
            if (A === L2A.CARRIAGE_RETURN) return this.skipNextNewLine = !0, L2A.LINE_FEED;
            if (this.skipNextNewLine = !1, qKA.isSurrogate(A)) A = this._processSurrogate(A);
            if (!(A > 31 && A < 127 || A === L2A.LINE_FEED || A === L2A.CARRIAGE_RETURN || A > 159 && A < 64976)) this._checkForProblematicCharacters(A);
            return A
        }
        _checkForProblematicCharacters(A) {
            if (qKA.isControlCodePoint(A)) this._err(eZ0.controlCharacterInInputStream);
            else if (qKA.isUndefinedCodePoint(A)) this._err(eZ0.noncharacterInInputStream)
        }
        retreat() {
            if (this.pos === this.lastGapPos) this.lastGapPos = this.gapStack.pop(), this.pos--;
            this.pos--
        }
    }
    U72.exports = $72
});
