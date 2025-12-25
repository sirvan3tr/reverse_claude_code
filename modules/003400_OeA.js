class OeA {
    text;
    startOffset;
    isPrecededByNewline;
    endsWithNewline;
    constructor(A, Q, B, G = !1) {
        this.text = A;
        this.startOffset = Q;
        this.isPrecededByNewline = B;
        this.endsWithNewline = G
    }
    equals(A) {
        return this.text === A.text && this.startOffset === A.startOffset
    }
    get length() {
        return this.text.length + (this.endsWithNewline ? 1 : 0)
    }
}
