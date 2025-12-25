var IY0 = U((P75) => {
    var {
        DOCUMENT_MODE: j75
    } = wo();
    P75.createDocument = function() {
        return {
            nodeName: "#document",
            mode: j75.NO_QUIRKS,
            childNodes: []
        }
    };
    P75.createDocumentFragment = function() {
        return {
            nodeName: "#document-fragment",
            childNodes: []
        }
    };
    P75.createElement = function(A, Q, B) {
        return {
            nodeName: A,
            tagName: A,
            attrs: B,
            namespaceURI: Q,
            childNodes: [],
            parentNode: null
        }
    };
    P75.createCommentNode = function(A) {
        return {
            nodeName: "#comment",
            data: A,
            parentNode: null
        }
    };
    var YG2 = function(A) {
            return {
                nodeName: "#text",
                value: A,
                parentNode: null
            }
        },
        JG2 = P75.appendChild = function(A, Q) {
            A.childNodes.push(Q), Q.parentNode = A
        },
        T75 = P75.insertBefore = function(A, Q, B) {
            let G = A.childNodes.indexOf(B);
            A.childNodes.splice(G, 0, Q), Q.parentNode = A
        };
    P75.setTemplateContent = function(A, Q) {
        A.content = Q
    };
    P75.getTemplateContent = function(A) {
        return A.content
    };
    P75.setDocumentType = function(A, Q, B, G) {
        let Z = null;
        for (let Y = 0; Y < A.childNodes.length; Y++)
            if (A.childNodes[Y].nodeName === "#documentType") {
                Z = A.childNodes[Y];
                break
            } if (Z) Z.name = Q, Z.publicId = B, Z.systemId = G;
        else JG2(A, {
            nodeName: "#documentType",
            name: Q,
            publicId: B,
            systemId: G
        })
    };
    P75.setDocumentMode = function(A, Q) {
        A.mode = Q
    };
    P75.getDocumentMode = function(A) {
        return A.mode
    };
    P75.detachNode = function(A) {
        if (A.parentNode) {
            let Q = A.parentNode.childNodes.indexOf(A);
            A.parentNode.childNodes.splice(Q, 1), A.parentNode = null
        }
    };
    P75.insertText = function(A, Q) {
        if (A.childNodes.length) {
            let B = A.childNodes[A.childNodes.length - 1];
            if (B.nodeName === "#text") {
                B.value += Q;
                return
            }
        }
        JG2(A, YG2(Q))
    };
    P75.insertTextBefore = function(A, Q, B) {
        let G = A.childNodes[A.childNodes.indexOf(B) - 1];
        if (G && G.nodeName === "#text") G.value += Q;
        else T75(A, YG2(Q), B)
    };
    P75.adoptAttributes = function(A, Q) {
        let B = [];
        for (let G = 0; G < A.attrs.length; G++) B.push(A.attrs[G].name);
        for (let G = 0; G < Q.length; G++)
            if (B.indexOf(Q[G].name) === -1) A.attrs.push(Q[G])
    };
    P75.getFirstChild = function(A) {
        return A.childNodes[0]
    };
    P75.getChildNodes = function(A) {
        return A.childNodes
    };
    P75.getParentNode = function(A) {
        return A.parentNode
    };
    P75.getAttrList = function(A) {
        return A.attrs
    };
    P75.getTagName = function(A) {
        return A.tagName
    };
    P75.getNamespaceURI = function(A) {
        return A.namespaceURI
    };
    P75.getTextNodeContent = function(A) {
        return A.value
    };
    P75.getCommentNodeContent = function(A) {
        return A.data
    };
    P75.getDocumentTypeNodeName = function(A) {
        return A.name
    };
    P75.getDocumentTypeNodePublicId = function(A) {
        return A.publicId
    };
    P75.getDocumentTypeNodeSystemId = function(A) {
        return A.systemId
    };
    P75.isTextNode = function(A) {
        return A.nodeName === "#text"
    };
    P75.isCommentNode = function(A) {
        return A.nodeName === "#comment"
    };
    P75.isDocumentTypeNode = function(A) {
        return A.nodeName === "#documentType"
    };
    P75.isElementNode = function(A) {
        return !!A.tagName
    };
    P75.setNodeSourceCodeLocation = function(A, Q) {
        A.sourceCodeLocation = Q
    };
    P75.getNodeSourceCodeLocation = function(A) {
        return A.sourceCodeLocation
    }
});
