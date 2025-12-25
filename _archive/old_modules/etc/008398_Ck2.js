var Ck2 = O(() => {
    e2();
    Qq();
    Nm5 = W0(async () => {
        try {
            let {
                parseCommand: A
            } = await Promise.resolve().then(() => (WE0(), IE0));
            if (!await A("echo test")) return null;
            return class {
                originalCommand;
                rootNode;
                constructor(G, Z) {
                    this.originalCommand = G, this.rootNode = Z
                }
                toString() {
                    return this.originalCommand
                }
                getPipeSegments() {
                    let G = [];
                    if (this.visitNodes(this.rootNode, (X) => {
                            if (X.type === "pipeline") {
                                let I = X.children;
                                for (let W of I)
                                    if (W && W.type === "|") G.push(W.startIndex)
                            }
                        }), G.length === 0) return [this.originalCommand];
                    let Z = [],
                        Y = 0;
                    for (let X of G) {
                        let I = this.originalCommand.slice(Y, X).trim();
                        if (I) Z.push(I);
                        Y = X + 1
                    }
                    let J = this.originalCommand.slice(Y).trim();
                    if (J) Z.push(J);
                    return Z
                }
                withoutOutputRedirections() {
                    let G = this.findOutputRedirectionNodes();
                    if (G.length === 0) return this.originalCommand;
                    G.sort((Y, J) => J.startIndex - Y.startIndex);
                    let Z = this.originalCommand;
                    for (let Y of G) Z = Z.slice(0, Y.startIndex) + Z.slice(Y.endIndex);
                    return Z.trim().replace(/\s+/g, " ")
                }
                getOutputRedirections() {
                    return this.findOutputRedirectionNodes().map(({
                        target: G,
                        operator: Z
                    }) => ({
                        target: G,
                        operator: Z
                    }))
                }
                findOutputRedirectionNodes() {
                    let G = [];
                    return this.visitNodes(this.rootNode, (Z) => {
                        if (Z.type === "file_redirect") {
                            let Y = Z.children,
                                J = Y.find((I) => I && (I.type === ">" || I.type === ">>")),
                                X = Y.find((I) => I && I.type === "word");
                            if (J && X) G.push({
                                startIndex: Z.startIndex,
                                endIndex: Z.endIndex,
                                target: X.text,
                                operator: J.type
                            })
                        }
                    }), G
                }
                visitNodes(G, Z) {
                    let Y = G;
                    Z(Y);
                    for (let J of Y.children)
                        if (J) this.visitNodes(J, Z)
                }
            }
        } catch {
            return null
        }
    }), bX1 = {
        async parse(A) {
            if (!A) return null;
            let Q = await Nm5();
            if (Q) try {
                let {
                    parseCommand: B
                } = await Promise.resolve().then(() => (WE0(), IE0)), G = await B(A);
                if (G) return new Q(A, G.rootNode)
            } catch {}
            return new zk2(A)
        }
    }
});
