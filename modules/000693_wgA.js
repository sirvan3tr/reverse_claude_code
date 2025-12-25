var wgA = U(($v0) => {
    Object.defineProperty($v0, "__esModule", {
        value: !0
    });
    $v0.observeNotification = $v0.Notification = $v0.NotificationKind = void 0;
    var SM9 = Wj(),
        xM9 = UgA(),
        yM9 = Zz1(),
        vM9 = vG(),
        kM9;
    (function(A) {
        A.NEXT = "N", A.ERROR = "E", A.COMPLETE = "C"
    })(kM9 = $v0.NotificationKind || ($v0.NotificationKind = {}));
    var bM9 = function() {
        function A(Q, B, G) {
            this.kind = Q, this.value = B, this.error = G, this.hasValue = Q === "N"
        }
        return A.prototype.observe = function(Q) {
            return Cv0(this, Q)
        }, A.prototype.do = function(Q, B, G) {
            var Z = this,
                Y = Z.kind,
                J = Z.value,
                X = Z.error;
            return Y === "N" ? Q === null || Q === void 0 ? void 0 : Q(J) : Y === "E" ? B === null || B === void 0 ? void 0 : B(X) : G === null || G === void 0 ? void 0 : G()
        }, A.prototype.accept = function(Q, B, G) {
            var Z;
            return vM9.isFunction((Z = Q) === null || Z === void 0 ? void 0 : Z.next) ? this.observe(Q) : this.do(Q, B, G)
        }, A.prototype.toObservable = function() {
            var Q = this,
                B = Q.kind,
                G = Q.value,
                Z = Q.error,
                Y = B === "N" ? xM9.of(G) : B === "E" ? yM9.throwError(function() {
                    return Z
                }) : B === "C" ? SM9.EMPTY : 0;
            if (!Y) throw TypeError("Unexpected notification kind " + B);
            return Y
        }, A.createNext = function(Q) {
            return new A("N", Q)
        }, A.createError = function(Q) {
            return new A("E", void 0, Q)
        }, A.createComplete = function() {
            return A.completeNotification
        }, A.completeNotification = new A("C"), A
    }();
    $v0.Notification = bM9;

    function Cv0(A, Q) {
        var B, G, Z, Y = A,
            J = Y.kind,
            X = Y.value,
            I = Y.error;
        if (typeof J !== "string") throw TypeError('Invalid notification, missing "kind"');
        J === "N" ? (B = Q.next) === null || B === void 0 || B.call(Q, X) : J === "E" ? (G = Q.error) === null || G === void 0 || G.call(Q, I) : (Z = Q.complete) === null || Z === void 0 || Z.call(Q)
    }
    $v0.observeNotification = Cv0
});
