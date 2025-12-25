var RR2 = U((SS5) => {
    var MS5 = cxA(),
        RS5 = sV0(),
        wR2 = VR2(),
        LR2 = UR2(),
        _S5 = RS5.DOMImplementation,
        qR2 = MS5.NAMESPACE,
        jS5 = LR2.ParseError,
        TS5 = LR2.XMLReader;

    function OR2(A) {
        return A.replace(/\r[\n\u0085]/g, `
`).replace(/[\r\u0085\u2028]/g, `
`)
    }

    function MR2(A) {
        this.options = A || {
            locator: {}
        }
    }
    MR2.prototype.parseFromString = function(A, Q) {
        var B = this.options,
            G = new TS5,
            Z = B.domBuilder || new AyA,
            Y = B.errorHandler,
            J = B.locator,
            X = B.xmlns || {},
            I = /\/x?html?$/.test(Q),
            W = I ? wR2.HTML_ENTITIES : wR2.XML_ENTITIES;
        if (J) Z.setDocumentLocator(J);
        if (G.errorHandler = PS5(Y, Z, J), G.domBuilder = B.domBuilder || Z, I) X[""] = qR2.HTML;
        X.xml = X.xml || qR2.XML;
        var K = B.normalizeLineEndings || OR2;
        if (A && typeof A === "string") G.parse(K(A), X, W);
        else G.errorHandler.error("invalid doc source");
        return Z.doc
    };

    function PS5(A, Q, B) {
        if (!A) {
            if (Q instanceof AyA) return Q;
            A = Q
        }
        var G = {},
            Z = A instanceof Function;
        B = B || {};

        function Y(J) {
            var X = A[J];
            if (!X && Z) X = A.length == 2 ? function(I) {
                A(J, I)
            } : A;
            G[J] = X && function(I) {
                X("[xmldom " + J + "]\t" + I + eV0(B))
            } || function() {}
        }
        return Y("warning"), Y("error"), Y("fatalError"), G
    }

    function AyA() {
        this.cdata = !1
    }

    function IHA(A, Q) {
        Q.lineNumber = A.lineNumber, Q.columnNumber = A.columnNumber
    }
    AyA.prototype = {
        startDocument: function() {
            if (this.doc = new _S5().createDocument(null, null, null), this.locator) this.doc.documentURI = this.locator.systemId
        },
        startElement: function(A, Q, B, G) {
            var Z = this.doc,
                Y = Z.createElementNS(A, B || Q),
                J = G.length;
            sY1(this, Y), this.currentElement = Y, this.locator && IHA(this.locator, Y);
            for (var X = 0; X < J; X++) {
                var A = G.getURI(X),
                    I = G.getValue(X),
                    B = G.getQName(X),
                    W = Z.createAttributeNS(A, B);
                this.locator && IHA(G.getLocator(X), W), W.value = W.nodeValue = I, Y.setAttributeNode(W)
            }
        },
        endElement: function(A, Q, B) {
            var G = this.currentElement,
                Z = G.tagName;
            this.currentElement = G.parentNode
        },
        startPrefixMapping: function(A, Q) {},
        endPrefixMapping: function(A) {},
        processingInstruction: function(A, Q) {
            var B = this.doc.createProcessingInstruction(A, Q);
            this.locator && IHA(this.locator, B), sY1(this, B)
        },
        ignorableWhitespace: function(A, Q, B) {},
        characters: function(A, Q, B) {
            if (A = NR2.apply(this, arguments), A) {
                if (this.cdata) var G = this.doc.createCDATASection(A);
                else var G = this.doc.createTextNode(A);
                if (this.currentElement) this.currentElement.appendChild(G);
                else if (/^\s*$/.test(A)) this.doc.appendChild(G);
                this.locator && IHA(this.locator, G)
            }
        },
        skippedEntity: function(A) {},
        endDocument: function() {
            this.doc.normalize()
        },
        setDocumentLocator: function(A) {
            if (this.locator = A) A.lineNumber = 0
        },
        comment: function(A, Q, B) {
            A = NR2.apply(this, arguments);
            var G = this.doc.createComment(A);
            this.locator && IHA(this.locator, G), sY1(this, G)
        },
        startCDATA: function() {
            this.cdata = !0
        },
        endCDATA: function() {
            this.cdata = !1
        },
        startDTD: function(A, Q, B) {
            var G = this.doc.implementation;
            if (G && G.createDocumentType) {
                var Z = G.createDocumentType(A, Q, B);
                this.locator && IHA(this.locator, Z), sY1(this, Z), this.doc.doctype = Z
            }
        },
        warning: function(A) {
            console.warn("[xmldom warning]\t" + A, eV0(this.locator))
        },
        error: function(A) {
            console.error("[xmldom error]\t" + A, eV0(this.locator))
        },
        fatalError: function(A) {
            throw new jS5(A, this.locator)
        }
    };

    function eV0(A) {
        if (A) return `
@` + (A.systemId || "") + "#[line:" + A.lineNumber + ",col:" + A.columnNumber + "]"
    }

    function NR2(A, Q, B) {
        if (typeof A == "string") return A.substr(Q, B);
        else {
            if (A.length >= Q + B || Q) return new java.lang.String(A, Q, B) + "";
            return A
        }
    }
    "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(A) {
        AyA.prototype[A] = function() {
            return null
        }
    });

    function sY1(A, Q) {
        if (!A.currentElement) A.doc.appendChild(Q);
        else A.currentElement.appendChild(Q)
    }
    SS5.__DOMHandler = AyA;
    SS5.normalizeLineEndings = OR2;
    SS5.DOMParser = MR2
});
