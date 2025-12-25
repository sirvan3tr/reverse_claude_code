var Rc1 = void 0,
    AXB, Ar8 = () => {
        if (Rc1 === void 0) throw Error("Yoga not loaded");
        return Rc1
    },
    UtA = (A) => {
        let Q = Ar8(),
            G = {
                nodeName: A,
                style: {},
                attributes: {},
                childNodes: [],
                parentNode: void 0,
                yogaNode: A !== "ink-virtual-text" && A !== "ink-link" && A !== "ink-progress" ? Q.Node.create() : void 0,
                dirty: !1
            };
        if (A === "ink-text") G.yogaNode?.setMeasureFunc(Br8.bind(null, G));
        return G
    },
    wtA = (A, Q) => {
        process.stderr.write(`[DEBUG] wtA: appending child ${Q.nodeName || Q.nodeValue || 'unknown'} to ${A.nodeName || 'container'}\n`);
        if (Q.parentNode) ONA(Q.parentNode, Q);
        if (Q.parentNode = A, A.childNodes.push(Q), Q.yogaNode) A.yogaNode?.insertChild(Q.yogaNode, A.yogaNode.getChildCount());
        process.stderr.write(`[DEBUG] wtA: child appended, childNodes.length: ${A.childNodes.length}\n`);
        Lg(A)
    },
    _c1 = (A, Q, B) => {
        if (Q.parentNode) ONA(Q.parentNode, Q);
        Q.parentNode = A;
        let G = A.childNodes.indexOf(B);
        if (G >= 0) {
            let Z = 0;
            if (Q.yogaNode && A.yogaNode) {
                for (let Y = 0; Y < G; Y++)
                    if (A.childNodes[Y]?.yogaNode) Z++
            }
            if (A.childNodes.splice(G, 0, Q), Q.yogaNode && A.yogaNode) A.yogaNode.insertChild(Q.yogaNode, Z);
            Lg(A);
            return
        }
        if (A.childNodes.push(Q), Q.yogaNode) A.yogaNode?.insertChild(Q.yogaNode, A.yogaNode.getChildCount());
        Lg(A)
    },
    ONA = (A, Q) => {
        if (Q.yogaNode) Q.parentNode?.yogaNode?.removeChild(Q.yogaNode);
        Q.parentNode = void 0;
        let B = A.childNodes.indexOf(Q);
        if (B >= 0) A.childNodes.splice(B, 1);
        Lg(A)
    },
    jc1 = (A, Q, B) => {
        if (Q === "children") return;
        if (A.attributes[Q] === B) return;
        A.attributes[Q] = B, Lg(A)
    },
    Tc1 = (A, Q) => {
        if (Qr8(A.style, Q)) return;
        A.style = Q, Lg(A)
    },
    QXB = (A) => {
        let Q = {
            nodeName: "#text",
            nodeValue: A,
            yogaNode: void 0,
            parentNode: void 0,
            style: {}
        };
        return MNA(Q, A), Q
    },
    Br8 = function(A, Q, B) {
        let G = A.nodeName === "#text" ? A.nodeValue : mJB(A),
            Z = tJB(G),
            Y = WtA(Z, Q);
        if (Y.width <= Q) return Y;
        if (Y.width >= 1 && Q > 0 && Q < 1) return Y;
        if (Z.includes(`
`) && B === CNA.Undefined) {
            let I = Math.max(Q, Y.width);
            return WtA(Z, I)
        }
        let J = A.style?.textWrap ?? "wrap",
            X = Zv(Z, Q, J);
        return WtA(X, Q)
    },
    Lg = (A) => {
        let Q = A,
            B = !1;
        while (Q) {
            if (Q.nodeName !== "#text") {
                if (Q.dirty = !0, !B && Q.nodeName === "ink-text" && Q.yogaNode) Q.yogaNode.markDirty(), B = !0
            }
            Q = Q.parentNode
        }
    },
    MNA = (A, Q) => {
        if (typeof Q !== "string") Q = String(Q);
        if (A.nodeValue === Q) return;
        A.nodeValue = Q, Lg(A)
    };
