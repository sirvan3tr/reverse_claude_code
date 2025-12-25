class EeA {
    tokenizer = IYA();
    style = MYA();
    inLink = !1;
    linkUrl;
    reset() {
        this.tokenizer.reset(), this.style = MYA(), this.inLink = !1, this.linkUrl = void 0
    }
    feed(A) {
        let Q = this.tokenizer.feed(A),
            B = [];
        for (let G of Q) {
            let Z = this.processToken(G);
            B.push(...Z)
        }
        return B
    }
    processToken(A) {
        switch (A.type) {
            case "text":
                return this.processText(A.value);
            case "sequence":
                return this.processSequence(A.value)
        }
    }
    processText(A) {
        let Q = [],
            B = "";
        for (let G of A)
            if (G.charCodeAt(0) === Yv.BEL) {
                if (B) {
                    let Z = [...XKB(B)];
                    if (Z.length > 0) Q.push({
                        type: "text",
                        graphemes: Z,
                        style: {
                            ...this.style
                        }
                    });
                    B = ""
                }
                Q.push({
                    type: "bell"
                })
            } else B += G;
        if (B) {
            let G = [...XKB(B)];
            if (G.length > 0) Q.push({
                type: "text",
                graphemes: G,
                style: {
                    ...this.style
                }
            })
        }
        return Q
    }
    processSequence(A) {
        switch (Ye8(A)) {
            case "csi": {
                let B = Ze8(A);
                if (!B) return [];
                if (B.type === "sgr") return this.style = GKB(B.params, this.style), [];
                return [B]
            }
            case "osc": {
                let B = A.slice(2);
                if (B.endsWith("\x07")) B = B.slice(0, -1);
                else if (B.endsWith("\x1B\\")) B = B.slice(0, -2);
                let G = mWB(B);
                if (G) {
                    if (G.type === "link")
                        if (G.action.type === "start") this.inLink = !0, this.linkUrl = G.action.url;
                        else this.inLink = !1, this.linkUrl = void 0;
                    return [G]
                }
                return []
            }
            case "esc": {
                let B = A.slice(1),
                    G = BKB(B);
                return G ? [G] : []
            }
            case "ss3":
                return [{
                    type: "unknown",
                    sequence: A
                }];
            default:
                return [{
                    type: "unknown",
                    sequence: A
                }]
        }
    }
}
