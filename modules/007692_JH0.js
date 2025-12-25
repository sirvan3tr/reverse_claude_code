var JH0 = U((g_2, u_2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X;
        ({
            isPlainObject: X
        } = Ib()), B = QH0(), Q = dR2(), Z = NL(), A = MW(), J = ZH0(), Y = HJ1(), u_2.exports = G = function() {
            class I extends Z {
                constructor(W) {
                    super(null);
                    if (this.name = "#document", this.type = A.Document, this.documentURI = null, this.domConfig = new Q, W || (W = {}), !W.writer) W.writer = new Y;
                    this.options = W, this.stringify = new J(W)
                }
                end(W) {
                    var K = {};
                    if (!W) W = this.options.writer;
                    else if (X(W)) K = W, W = this.options.writer;
                    return W.document(this, W.filterOptions(K))
                }
                toString(W) {
                    return this.options.writer.document(this, this.options.writer.filterOptions(W))
                }
                createElement(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createDocumentFragment() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createTextNode(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createComment(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createCDATASection(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createProcessingInstruction(W, K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createAttribute(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createEntityReference(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagName(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                importNode(W, K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createElementNS(W, K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createAttributeNS(W, K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByTagNameNS(W, K) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementById(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                adoptNode(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                normalizeDocument() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                renameNode(W, K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                getElementsByClassName(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createEvent(W) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createRange() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createNodeIterator(W, K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
                createTreeWalker(W, K, V) {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }
            return Object.defineProperty(I.prototype, "implementation", {
                value: new B
            }), Object.defineProperty(I.prototype, "doctype", {
                get: function() {
                    var W, K, V, H;
                    H = this.children;
                    for (K = 0, V = H.length; K < V; K++)
                        if (W = H[K], W.type === A.DocType) return W;
                    return null
                }
            }), Object.defineProperty(I.prototype, "documentElement", {
                get: function() {
                    return this.rootObject || null
                }
            }), Object.defineProperty(I.prototype, "inputEncoding", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(I.prototype, "strictErrorChecking", {
                get: function() {
                    return !1
                }
            }), Object.defineProperty(I.prototype, "xmlEncoding", {
                get: function() {
                    if (this.children.length !== 0 && this.children[0].type === A.Declaration) return this.children[0].encoding;
                    else return null
                }
            }), Object.defineProperty(I.prototype, "xmlStandalone", {
                get: function() {
                    if (this.children.length !== 0 && this.children[0].type === A.Declaration) return this.children[0].standalone === "yes";
                    else return !1
                }
            }), Object.defineProperty(I.prototype, "xmlVersion", {
                get: function() {
                    if (this.children.length !== 0 && this.children[0].type === A.Declaration) return this.children[0].version;
                    else return "1.0"
                }
            }), Object.defineProperty(I.prototype, "URL", {
                get: function() {
                    return this.documentURI
                }
            }), Object.defineProperty(I.prototype, "origin", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(I.prototype, "compatMode", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(I.prototype, "characterSet", {
                get: function() {
                    return null
                }
            }), Object.defineProperty(I.prototype, "contentType", {
                get: function() {
                    return null
                }
            }), I
        }.call(this)
    }).call(g_2)
});
