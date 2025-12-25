class Ul2 {
    text;
    tokens;
    visiblePos = 0;
    stringPos = 0;
    tokenIdx = 0;
    charIdx = 0;
    codes = [];
    constructor(A) {
        this.text = A;
        this.tokens = CYA(A)
    }
    segment(A) {
        let Q = [];
        for (let G of A) {
            let Z = this.segmentTo(G.start);
            if (Z) Q.push(Z);
            let Y = this.segmentTo(G.end);
            if (Y) Y.highlight = G, Q.push(Y)
        }
        let B = this.segmentTo(1 / 0);
        if (B) Q.push(B);
        return Q
    }
    segmentTo(A) {
        if (this.tokenIdx >= this.tokens.length || A <= this.visiblePos) return null;
        let Q = this.visiblePos;
        while (this.tokenIdx < this.tokens.length) {
            let I = this.tokens[this.tokenIdx];
            if (I.type !== "ansi") break;
            this.codes.push(I), this.stringPos += I.code.length, this.tokenIdx++
        }
        let B = this.stringPos,
            G = [...this.codes];
        while (this.visiblePos < A && this.tokenIdx < this.tokens.length) {
            let I = this.tokens[this.tokenIdx];
            if (I.type === "ansi") this.codes.push(I), this.stringPos += I.code.length, this.tokenIdx++;
            else {
                let W = A - this.visiblePos,
                    K = I.value.length - this.charIdx,
                    V = Math.min(W, K);
                if (this.stringPos += V, this.visiblePos += V, this.charIdx += V, this.charIdx >= I.value.length) this.tokenIdx++, this.charIdx = 0
            }
        }
        if (this.stringPos === B) return null;
        let Z = Cl2(G),
            Y = Cl2(this.codes);
        this.codes = Y;
        let J = RN(Z),
            X = RN(t1A(Y));
        return {
            text: J + this.text.substring(B, this.stringPos) + X,
            start: Q
        }
    }
}

