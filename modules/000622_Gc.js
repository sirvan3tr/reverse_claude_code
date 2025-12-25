var Gc = U((ES0) => {
    Object.defineProperty(ES0, "__esModule", {
        value: !0
    });
    ES0.createErrorClass = void 0;

    function mq9(A) {
        var Q = function(G) {
                Error.call(G), G.stack = Error().stack
            },
            B = A(Q);
        return B.prototype = Object.create(Error.prototype), B.prototype.constructor = B, B
    }
    ES0.createErrorClass = mq9
});
