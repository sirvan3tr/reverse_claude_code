class _8 {
    measuredText;
    selection;
    offset;
    constructor(A, Q = 0, B = 0) {
        this.measuredText = A;
        this.selection = B;
        this.offset = Math.max(0, Math.min(this.text.length, Q))
    }
    static fromText(A, Q, B = 0, G = 0) {
        return new _8(new rKB(A, Q - 1), B, G)
    }
    render(A, Q, B) {
        let {
            line: G,
            column: Z
        } = this.getPosition();
        return this.measuredText.getWrappedText().map((Y, J, X) => {
            let I = Y;
            if (Q && J === X.length - 1) {
                let E = Math.max(0, Y.length - 6);
                I = Q.repeat(E) + Y.slice(E)
            }
            if (G !== J) return I.trimEnd();
            let W = this.measuredText.displayWidthToStringIndex(I, Z),
                K = Array.from(ol1.segment(I)).map(({
                    segment: E,
                    index: z
                }) => ({
                    segment: E,
                    index: z
                })),
                V = "",
                H = A,
                D = "";
            for (let {
                    segment: E,
                    index: z
                }
                of K) {
                let $ = z + E.length;
                if ($ <= W) V += E;
                else if (z < W && $ > W) H = E;
                else if (z === W) H = E;
                else D += E
            }
            let F = A ? B(H) : H;
            return V + F + D.trimEnd()
        }).join(`
`)
    }
    left() {
        if (this.offset === 0) return this;
        let A = this.measuredText.prevOffset(this.offset);
        return new _8(this.measuredText, A)
    }
    right() {
        if (this.offset >= this.text.length) return this;
        let A = this.measuredText.nextOffset(this.offset);
        return new _8(this.measuredText, Math.min(A, this.text.length))
    }
    up() {
        let {
            line: A,
            column: Q
        } = this.getPosition();
        if (A === 0) return this;
        let B = this.measuredText.getWrappedText()[A - 1];
        if (!B) return this;
        let G = qY(B);
        if (Q > G) {
            let Y = this.getOffset({
                line: A - 1,
                column: G
            });
            return new _8(this.measuredText, Y, 0)
        }
        let Z = this.getOffset({
            line: A - 1,
            column: Q
        });
        return new _8(this.measuredText, Z, 0)
    }
    down() {
        let {
            line: A,
            column: Q
        } = this.getPosition();
        if (A >= this.measuredText.lineCount - 1) return this;
        let B = this.measuredText.getWrappedText()[A + 1];
        if (!B) return this;
        let G = qY(B);
        if (Q > G) {
            let Y = this.getOffset({
                line: A + 1,
                column: G
            });
            return new _8(this.measuredText, Y, 0)
        }
        let Z = this.getOffset({
            line: A + 1,
            column: Q
        });
        return new _8(this.measuredText, Z, 0)
    }
    startOfCurrentLine() {
        let {
            line: A
        } = this.getPosition();
        return new _8(this.measuredText, this.getOffset({
            line: A,
            column: 0
        }), 0)
    }
    startOfLine() {
        let {
            line: A,
            column: Q
        } = this.getPosition();
        if (Q === 0 && A > 0) return new _8(this.measuredText, this.getOffset({
            line: A - 1,
            column: 0
        }), 0);
        return this.startOfCurrentLine()
    }
    firstNonBlankInLine() {
        let {
            line: A
        } = this.getPosition(), B = (this.measuredText.getWrappedText()[A] || "").match(/^\s*\S/), G = B?.index ? B.index + B[0].length - 1 : 0, Z = this.getOffset({
            line: A,
            column: G
        });
        return new _8(this.measuredText, Z, 0)
    }
    endOfLine() {
        let {
            line: A
        } = this.getPosition(), Q = this.measuredText.getLineLength(A), B = this.getOffset({
            line: A,
            column: Q
        });
        return new _8(this.measuredText, B, 0)
    }
    findLogicalLineStart(A = this.offset) {
        let Q = this.text.lastIndexOf(`
`, A - 1);
        return Q === -1 ? 0 : Q + 1
    }
    findLogicalLineEnd(A = this.offset) {
        let Q = this.text.indexOf(`
`, A);
        return Q === -1 ? this.text.length : Q
    }
    getLogicalLineBounds() {
        return {
            start: this.findLogicalLineStart(),
            end: this.findLogicalLineEnd()
        }
    }
    createCursorWithColumn(A, Q, B) {
        let G = Q - A,
            Z = Math.min(B, G);
        return new _8(this.measuredText, A + Z, 0)
    }
    endOfLogicalLine() {
        return new _8(this.measuredText, this.findLogicalLineEnd(), 0)
    }
    startOfLogicalLine() {
        return new _8(this.measuredText, this.findLogicalLineStart(), 0)
    }
    firstNonBlankInLogicalLine() {
        let {
            start: A,
            end: Q
        } = this.getLogicalLineBounds(), G = this.text.slice(A, Q).match(/\S/), Z = A + (G?.index ?? 0);
        return new _8(this.measuredText, Z, 0)
    }
    upLogicalLine() {
        let {
            start: A
        } = this.getLogicalLineBounds();
        if (A === 0) return new _8(this.measuredText, 0, 0);
        let Q = this.offset - A,
            B = A - 1,
            G = this.findLogicalLineStart(B);
        return this.createCursorWithColumn(G, B, Q)
    }
    downLogicalLine() {
        let {
            start: A,
            end: Q
        } = this.getLogicalLineBounds();
        if (Q >= this.text.length) return new _8(this.measuredText, this.text.length, 0);
        let B = this.offset - A,
            G = Q + 1,
            Z = this.findLogicalLineEnd(G);
        return this.createCursorWithColumn(G, Z, B)
    }
    nextWord() {
        if (this.isAtEnd()) return this;
        let A = this.measuredText.getWordBoundaries();
        for (let Q of A)
            if (Q.isWordLike && Q.start > this.offset) return new _8(this.measuredText, Q.start);
        return new _8(this.measuredText, this.text.length)
    }
    endOfWord() {
        if (this.isAtEnd()) return this;
        let A = this.measuredText.getWordBoundaries();
        for (let Q of A) {
            if (!Q.isWordLike) continue;
            if (this.offset >= Q.start && this.offset < Q.end - 1) return new _8(this.measuredText, Q.end - 1);
            if (this.offset === Q.end - 1) {
                for (let B of A)
                    if (B.isWordLike && B.start > this.offset) return new _8(this.measuredText, B.end - 1);
                return this
            }
        }
        for (let Q of A)
            if (Q.isWordLike && Q.start > this.offset) return new _8(this.measuredText, Q.end - 1);
        return this
    }
    prevWord() {
        if (this.isAtStart()) return this;
        let A = this.measuredText.getWordBoundaries(),
            Q = null;
        for (let B of A) {
            if (!B.isWordLike) continue;
            if (B.start < this.offset) {
                if (this.offset > B.start && this.offset <= B.end) return new _8(this.measuredText, B.start);
                Q = B.start
            }
        }
        if (Q !== null) return new _8(this.measuredText, Q);
        return new _8(this.measuredText, 0)
    }
    nextWORD() {
        let A = this;
        while (!A.isOverWhitespace() && !A.isAtEnd()) A = A.right();
        while (A.isOverWhitespace() && !A.isAtEnd()) A = A.right();
        return A
    }
    endOfWORD() {
        let A = this;
        if (!A.isOverWhitespace() && (A.right().isOverWhitespace() || A.right().isAtEnd())) return A = A.right(), A.endOfWORD();
        if (A.isOverWhitespace()) A = A.nextWORD();
        while (!A.right().isOverWhitespace() && !A.isAtEnd()) A = A.right();
        return A
    }
    prevWORD() {
        let A = this;
        if (A.left().isOverWhitespace()) A = A.left();
        while (A.isOverWhitespace() && !A.isAtStart()) A = A.left();
        if (!A.isOverWhitespace())
            while (!A.left().isOverWhitespace() && !A.isAtStart()) A = A.left();
        return A
    }
    modifyText(A, Q = "") {
        let B = this.offset,
            G = A.offset,
            Z = this.text.slice(0, B) + Q + this.text.slice(G);
        return _8.fromText(Z, this.columns, B + Q.normalize("NFC").length)
    }
    insert(A) {
        return this.modifyText(this, A)
    }
    del() {
        if (this.isAtEnd()) return this;
        return this.modifyText(this.right())
    }
    backspace() {
        if (this.isAtStart()) return this;
        return this.left().modifyText(this)
    }
    deleteToLineStart() {
        let A = this.startOfCurrentLine(),
            Q = this.text.slice(A.offset, this.offset);
        return {
            cursor: A.modifyText(this),
            killed: Q
        }
    }
    deleteToLineEnd() {
        if (this.text[this.offset] === `
`) return {
            cursor: this.modifyText(this.right()),
            killed: `
`
        };
        let A = this.endOfLine(),
            Q = this.text.slice(this.offset, A.offset);
        return {
            cursor: this.modifyText(A),
            killed: Q
        }
    }
    deleteToLogicalLineEnd() {
        if (this.text[this.offset] === `
`) return this.modifyText(this.right());
        return this.modifyText(this.endOfLogicalLine())
    }
    deleteWordBefore() {
        if (this.isAtStart()) return {
            cursor: this,
            killed: ""
        };
        let A = this.prevWord(),
            Q = this.text.slice(A.offset, this.offset);
        return {
            cursor: A.modifyText(this),
            killed: Q
        }
    }
    deleteWordAfter() {
        if (this.isAtEnd()) return this;
        return this.modifyText(this.nextWord())
    }
    isOverWhitespace() {
        let A = this.text[this.offset] ?? "";
        return /\s/.test(A)
    }
    equals(A) {
        return this.offset === A.offset && this.measuredText === A.measuredText
    }
    isAtStart() {
        return this.offset === 0
    }
    isAtEnd() {
        return this.offset >= this.text.length
    }
    startOfFirstLine() {
        return new _8(this.measuredText, 0, 0)
    }
    startOfLastLine() {
        let A = this.text.lastIndexOf(`
`);
        if (A === -1) return this.startOfLine();
        return new _8(this.measuredText, A + 1, 0)
    }
    get text() {
        return this.measuredText.text
    }
    get columns() {
        return this.measuredText.columns + 1
    }
    getPosition() {
        return this.measuredText.getPositionFromOffset(this.offset)
    }
    getOffset(A) {
        return this.measuredText.getOffsetFromPosition(A)
    }
}
