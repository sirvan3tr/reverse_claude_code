var jI = U((fd5) => {
    var _I = iX1(),
        RW = _I,
        bd5 = nX1().isApiWritable;
    fd5.NAMESPACE = {
        HTML: "http://www.w3.org/1999/xhtml",
        XML: "http://www.w3.org/XML/1998/namespace",
        XMLNS: "http://www.w3.org/2000/xmlns/",
        MATHML: "http://www.w3.org/1998/Math/MathML",
        SVG: "http://www.w3.org/2000/svg",
        XLINK: "http://www.w3.org/1999/xlink"
    };
    fd5.IndexSizeError = function() {
        throw new _I(RW.INDEX_SIZE_ERR)
    };
    fd5.HierarchyRequestError = function() {
        throw new _I(RW.HIERARCHY_REQUEST_ERR)
    };
    fd5.WrongDocumentError = function() {
        throw new _I(RW.WRONG_DOCUMENT_ERR)
    };
    fd5.InvalidCharacterError = function() {
        throw new _I(RW.INVALID_CHARACTER_ERR)
    };
    fd5.NoModificationAllowedError = function() {
        throw new _I(RW.NO_MODIFICATION_ALLOWED_ERR)
    };
    fd5.NotFoundError = function() {
        throw new _I(RW.NOT_FOUND_ERR)
    };
    fd5.NotSupportedError = function() {
        throw new _I(RW.NOT_SUPPORTED_ERR)
    };
    fd5.InvalidStateError = function() {
        throw new _I(RW.INVALID_STATE_ERR)
    };
    fd5.SyntaxError = function() {
        throw new _I(RW.SYNTAX_ERR)
    };
    fd5.InvalidModificationError = function() {
        throw new _I(RW.INVALID_MODIFICATION_ERR)
    };
    fd5.NamespaceError = function() {
        throw new _I(RW.NAMESPACE_ERR)
    };
    fd5.InvalidAccessError = function() {
        throw new _I(RW.INVALID_ACCESS_ERR)
    };
    fd5.TypeMismatchError = function() {
        throw new _I(RW.TYPE_MISMATCH_ERR)
    };
    fd5.SecurityError = function() {
        throw new _I(RW.SECURITY_ERR)
    };
    fd5.NetworkError = function() {
        throw new _I(RW.NETWORK_ERR)
    };
    fd5.AbortError = function() {
        throw new _I(RW.ABORT_ERR)
    };
    fd5.UrlMismatchError = function() {
        throw new _I(RW.URL_MISMATCH_ERR)
    };
    fd5.QuotaExceededError = function() {
        throw new _I(RW.QUOTA_EXCEEDED_ERR)
    };
    fd5.TimeoutError = function() {
        throw new _I(RW.TIMEOUT_ERR)
    };
    fd5.InvalidNodeTypeError = function() {
        throw new _I(RW.INVALID_NODE_TYPE_ERR)
    };
    fd5.DataCloneError = function() {
        throw new _I(RW.DATA_CLONE_ERR)
    };
    fd5.nyi = function() {
        throw Error("NotYetImplemented")
    };
    fd5.shouldOverride = function() {
        throw Error("Abstract function; should be overriding in subclass.")
    };
    fd5.assert = function(A, Q) {
        if (!A) throw Error("Assertion failed: " + (Q || "") + `
` + Error().stack)
    };
    fd5.expose = function(A, Q) {
        for (var B in A) Object.defineProperty(Q.prototype, B, {
            value: A[B],
            writable: bd5
        })
    };
    fd5.merge = function(A, Q) {
        for (var B in Q) A[B] = Q[B]
    };
    fd5.documentOrder = function(A, Q) {
        return 3 - (A.compareDocumentPosition(Q) & 6)
    };
    fd5.toASCIILowerCase = function(A) {
        return A.replace(/[A-Z]+/g, function(Q) {
            return Q.toLowerCase()
        })
    };
    fd5.toASCIIUpperCase = function(A) {
        return A.replace(/[a-z]+/g, function(Q) {
            return Q.toUpperCase()
        })
    }
});
