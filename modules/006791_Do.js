var Do = U(($32) => {
    Object.defineProperty($32, "__esModule", {
        value: !0
    });
    var wZ0;

    function qZ0() {
        if (wZ0 === void 0) throw Error("No runtime abstraction layer installed");
        return wZ0
    }(function(A) {
        function Q(B) {
            if (B === void 0) throw Error("No runtime abstraction layer provided");
            wZ0 = B
        }
        A.install = Q
    })(qZ0 || (qZ0 = {}));
    $32.default = qZ0
});
