class rKB {
    columns;
    _wrappedLines;
    text;
    navigationCache;
    graphemeBoundaries;
    constructor(A, Q) {
        this.columns = Q;
        this.text = A.normalize("NFC"), this.navigationCache = new Map
    }
    get wrappedLines() {
        if (!this._wrappedLines) this._wrappedLines = this.measureWrappedText();
        return this._wrappedLines
    }
    getGraphemeBoundaries() {
        if (!this.graphemeBoundaries) {
            this.graphemeBoundaries = [];
            for (let {
                    index: A
                }
                of ol1.segment(this.text)) this.graphemeBoundaries.push(A);
            this.graphemeBoundaries.push(this.text.length)
        }
        return this.graphemeBoundaries
    }
    wordBoundariesCache;
    getWordBoundaries() {
        if (!this.wordBoundariesCache) {
            this.wordBoundariesCache = [];
            for (let A of ce8.segment(this.text)) this.wordBoundariesCache.push({
                start: A.index,
                end: A.index + A.segment.length,
                isWordLike: A.isWordLike ?? !1
            })
        }
        return this.wordBoundariesCache
    }
    binarySearchBoundary(A, Q, B) {
        let G = 0,
            Z = A.length - 1,
            Y = B ? this.text.length : 0;
        while (G <= Z) {
            let J = Math.floor((G + Z) / 2),
                X = A[J];
            if (X === void 0) break;
            if (B)
                if (X > Q) Y = X, Z = J - 1;
                else G = J + 1;
            else if (X < Q) Y = X, G = J + 1;
            else Z = J - 1
        }
        return Y
    }
    stringIndexToDisplayWidth(A, Q) {
        if (Q <= 0) return 0;
        if (Q >= A.length) return qY(A);
        return qY(A.substring(0, Q))
    }
    displayWidthToStringIndex(A, Q) {
        if (Q <= 0) return 0;
        if (!A) return 0;
        if (A === this.text) return this.offsetAtDisplayWidth(Q);
        let B = 0,
            G = 0;
        for (let {
                segment: Z,
                index: Y
            }
            of ol1.segment(A)) {
            let J = qY(Z);
            if (B + J > Q) break;
            B += J, G = Y + Z.length
        }
        return G
    }
    offsetAtDisplayWidth(A) {
        if (A <= 0) return 0;
        let Q = 0,
            B = this.getGraphemeBoundaries();
        for (let G = 0; G < B.length - 1; G++) {
            let Z = B[G],
                Y = B[G + 1];
            if (Z === void 0 || Y === void 0) continue;
            let J = this.text.substring(Z, Y),
                X = qY(J);
            if (Q + X > A) return Z;
            Q += X
        }
        return this.text.length
    }
    measureWrappedText() {
        let A = ZYA(this.text, this.columns, {
                hard: !0,
                trim: !1
            }),
            Q = [],
            B = 0,
            G = -1,
            Z = A.split(`
`);
        for (let Y = 0; Y < Z.length; Y++) {
            let J = Z[Y],
                X = (I) => Y === 0 || I > 0 && this.text[I - 1] === `
`;
            if (J.length === 0)
                if (G = this.text.indexOf(`
`, G + 1), G !== -1) {
                    let I = G,
                        W = !0;
                    Q.push(new OeA(J, I, X(I), !0))
                } else {
                    let I = this.text.length;
                    Q.push(new OeA(J, I, X(I), !1))
                }
            else {
                let I = this.text.indexOf(J, B);
                if (I === -1) throw Error("Failed to find wrapped line in text");
                B = I + J.length;
                let W = I + J.length,
                    K = W < this.text.length && this.text[W] === `
`;
                if (K) G = W;
                Q.push(new OeA(J, I, X(I), K))
            }
        }
        return Q
    }
    getWrappedText() {
        return this.wrappedLines.map((A) => A.isPrecededByNewline ? A.text : A.text.trimStart())
    }
    getWrappedLines() {
        return this.wrappedLines
    }
    getLine(A) {
        let Q = this.wrappedLines;
        return Q[Math.max(0, Math.min(A, Q.length - 1))]
    }
    getOffsetFromPosition(A) {
        let Q = this.getLine(A.line);
        if (Q.text.length === 0 && Q.endsWithNewline) return Q.startOffset;
        let B = Q.isPrecededByNewline ? 0 : Q.text.length - Q.text.trimStart().length,
            G = A.column + B,
            Z = this.displayWidthToStringIndex(Q.text, G),
            Y = Q.startOffset + Z,
            J = Q.startOffset + Q.text.length,
            X = J,
            I = qY(Q.text);
        if (Q.endsWithNewline && A.column > I) X = J + 1;
        return Math.min(Y, X)
    }
    getLineLength(A) {
        let Q = this.getLine(A);
        return qY(Q.text)
    }
    getPositionFromOffset(A) {
        let Q = this.wrappedLines;
        for (let Z = 0; Z < Q.length; Z++) {
            let Y = Q[Z],
                J = Q[Z + 1];
            if (A >= Y.startOffset && (!J || A < J.startOffset)) {
                let X = A - Y.startOffset,
                    I;
                if (Y.isPrecededByNewline) I = this.stringIndexToDisplayWidth(Y.text, X);
                else {
                    let W = Y.text.length - Y.text.trimStart().length;
                    if (X < W) I = 0;
                    else {
                        let K = Y.text.trimStart(),
                            V = X - W;
                        I = this.stringIndexToDisplayWidth(K, V)
                    }
                }
                return {
                    line: Z,
                    column: Math.max(0, I)
                }
            }
        }
        let B = Q.length - 1,
            G = this.wrappedLines[B];
        return {
            line: B,
            column: qY(G.text)
        }
    }
    get lineCount() {
        return this.wrappedLines.length
    }
    withCache(A, Q) {
        let B = this.navigationCache.get(A);
        if (B !== void 0) return B;
        let G = Q();
        return this.navigationCache.set(A, G), G
    }
    nextOffset(A) {
        return this.withCache(`next:${A}`, () => {
            let Q = this.getGraphemeBoundaries();
            return this.binarySearchBoundary(Q, A, !0)
        })
    }
    prevOffset(A) {
        if (A <= 0) return 0;
        return this.withCache(`prev:${A}`, () => {
            let Q = this.getGraphemeBoundaries();
            return this.binarySearchBoundary(Q, A, !1)
        })
    }
}
