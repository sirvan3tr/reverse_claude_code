function JQ0(A) {
    return JQ0 = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(Q) {
        return typeof Q
    } : function(Q) {
        return Q && typeof Symbol == "function" && Q.constructor === Symbol && Q !== Symbol.prototype ? "symbol" : typeof Q
    }, JQ0(A)
}

