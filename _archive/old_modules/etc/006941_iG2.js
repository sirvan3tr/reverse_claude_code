var iG2 = U((uY5) => {
    var fY5 = dG2(),
        {
            DOCUMENT_MODE: hY5
        } = CY0(),
        pG2 = {
            element: 1,
            text: 3,
            cdata: 4,
            comment: 8
        },
        cG2 = {
            tagName: "name",
            childNodes: "children",
            parentNode: "parent",
            previousSibling: "prev",
            nextSibling: "next",
            nodeValue: "data"
        };
    class Lo {
        constructor(A) {
            for (let Q of Object.keys(A)) this[Q] = A[Q]
        }
        get firstChild() {
            let A = this.children;
            return A && A[0] || null
        }
        get lastChild() {
            let A = this.children;
            return A && A[A.length - 1] || null
        }
        get nodeType() {
            return pG2[this.type] || pG2.element
        }
    }
    Object.keys(cG2).forEach((A) => {
        let Q = cG2[A];
        Object.defineProperty(Lo.prototype, A, {
            get: function() {
                return this[Q] || null
            },
            set: function(B) {
                return this[Q] = B, B
            }
        })
    });
    uY5.createDocument = function() {
        return new Lo({
            type: "root",
            name: "root",
            parent: null,
            prev: null,
            next: null,
            children: [],
            "x-mode": hY5.NO_QUIRKS
        })
    };
    uY5.createDocumentFragment = function() {
        return new Lo({
            type: "root",
            name: "root",
            parent: null,
            prev: null,
            next: null,
            children: []
        })
    };
    uY5.createElement = function(A, Q, B) {
        let G = Object.create(null),
            Z = Object.create(null),
            Y = Object.create(null);
        for (let J = 0; J < B.length; J++) {
            let X = B[J].name;
            G[X] = B[J].value, Z[X] = B[J].namespace, Y[X] = B[J].prefix
        }
        return new Lo({
            type: A === "script" || A === "style" ? A : "tag",
            name: A,
            namespace: Q,
            attribs: G,
            "x-attribsNamespace": Z,
            "x-attribsPrefix": Y,
            children: [],
            parent: null,
            prev: null,
            next: null
        })
    };
    uY5.createCommentNode = function(A) {
        return new Lo({
            type: "comment",
            data: A,
            parent: null,
            prev: null,
            next: null
        })
    };
    var lG2 = function(A) {
            return new Lo({
                type: "text",
                data: A,
                parent: null,
                prev: null,
                next: null
            })
        },
        $Y0 = uY5.appendChild = function(A, Q) {
            let B = A.children[A.children.length - 1];
            if (B) B.next = Q, Q.prev = B;
            A.children.push(Q), Q.parent = A
        },
        gY5 = uY5.insertBefore = function(A, Q, B) {
            let G = A.children.indexOf(B),
                Z = B.prev;
            if (Z) Z.next = Q, Q.prev = Z;
            B.prev = Q, Q.next = B, A.children.splice(G, 0, Q), Q.parent = A
        };
    uY5.setTemplateContent = function(A, Q) {
        $Y0(A, Q)
    };
    uY5.getTemplateContent = function(A) {
        return A.children[0]
    };
    uY5.setDocumentType = function(A, Q, B, G) {
        let Z = fY5.serializeContent(Q, B, G),
            Y = null;
        for (let J = 0; J < A.children.length; J++)
            if (A.children[J].type === "directive" && A.children[J].name === "!doctype") {
                Y = A.children[J];
                break
            } if (Y) Y.data = Z, Y["x-name"] = Q, Y["x-publicId"] = B, Y["x-systemId"] = G;
        else $Y0(A, new Lo({
            type: "directive",
            name: "!doctype",
            data: Z,
            "x-name": Q,
            "x-publicId": B,
            "x-systemId": G
        }))
    };
    uY5.setDocumentMode = function(A, Q) {
        A["x-mode"] = Q
    };
    uY5.getDocumentMode = function(A) {
        return A["x-mode"]
    };
    uY5.detachNode = function(A) {
        if (A.parent) {
            let Q = A.parent.children.indexOf(A),
                B = A.prev,
                G = A.next;
            if (A.prev = null, A.next = null, B) B.next = G;
            if (G) G.prev = B;
            A.parent.children.splice(Q, 1), A.parent = null
        }
    };
    uY5.insertText = function(A, Q) {
        let B = A.children[A.children.length - 1];
        if (B && B.type === "text") B.data += Q;
        else $Y0(A, lG2(Q))
    };
    uY5.insertTextBefore = function(A, Q, B) {
        let G = A.children[A.children.indexOf(B) - 1];
        if (G && G.type === "text") G.data += Q;
        else gY5(A, lG2(Q), B)
    };
    uY5.adoptAttributes = function(A, Q) {
        for (let B = 0; B < Q.length; B++) {
            let G = Q[B].name;
            if (typeof A.attribs[G] > "u") A.attribs[G] = Q[B].value, A["x-attribsNamespace"][G] = Q[B].namespace, A["x-attribsPrefix"][G] = Q[B].prefix
        }
    };
    uY5.getFirstChild = function(A) {
        return A.children[0]
    };
    uY5.getChildNodes = function(A) {
        return A.children
    };
    uY5.getParentNode = function(A) {
        return A.parent
    };
    uY5.getAttrList = function(A) {
        let Q = [];
        for (let B in A.attribs) Q.push({
            name: B,
            value: A.attribs[B],
            namespace: A["x-attribsNamespace"][B],
            prefix: A["x-attribsPrefix"][B]
        });
        return Q
    };
    uY5.getTagName = function(A) {
        return A.name
    };
    uY5.getNamespaceURI = function(A) {
        return A.namespace
    };
    uY5.getTextNodeContent = function(A) {
        return A.data
    };
    uY5.getCommentNodeContent = function(A) {
        return A.data
    };
    uY5.getDocumentTypeNodeName = function(A) {
        return A["x-name"]
    };
    uY5.getDocumentTypeNodePublicId = function(A) {
        return A["x-publicId"]
    };
    uY5.getDocumentTypeNodeSystemId = function(A) {
        return A["x-systemId"]
    };
    uY5.isTextNode = function(A) {
        return A.type === "text"
    };
    uY5.isCommentNode = function(A) {
        return A.type === "comment"
    };
    uY5.isDocumentTypeNode = function(A) {
        return A.type === "directive" && A.name === "!doctype"
    };
    uY5.isElementNode = function(A) {
        return !!A.attribs
    };
    uY5.setNodeSourceCodeLocation = function(A, Q) {
        A.sourceCodeLocation = Q
    };
    uY5.getNodeSourceCodeLocation = function(A) {
        return A.sourceCodeLocation
    };
    uY5.updateNodeSourceCodeLocation = function(A, Q) {
        A.sourceCodeLocation = Object.assign(A.sourceCodeLocation, Q)
    }
});
