var GY0 = U((tXZ, b72) => {
    var H75 = Tk();
    class k72 extends H75 {
        constructor(A) {
            super(A);
            this.preprocessor = A, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.offset = 0, this.col = 0, this.line = 1
        }
        _getOverriddenMethods(A, Q) {
            return {
                advance() {
                    let B = this.pos + 1,
                        G = this.html[B];
                    if (A.isEol) A.isEol = !1, A.line++, A.lineStartPos = B;
                    if (G === `
` || G === "\r" && this.html[B + 1] !== `
`) A.isEol = !0;
                    return A.col = B - A.lineStartPos + 1, A.offset = A.droppedBufferSize + B, Q.advance.call(this)
                },
                retreat() {
                    Q.retreat.call(this), A.isEol = !1, A.col = this.pos - A.lineStartPos + 1
                },
                dropParsedChunk() {
                    let B = this.pos;
                    Q.dropParsedChunk.call(this);
                    let G = B - this.pos;
                    A.lineStartPos -= G, A.droppedBufferSize += G, A.offset = A.droppedBufferSize + this.pos
                }
            }
        }
    }
    b72.exports = k72
});
