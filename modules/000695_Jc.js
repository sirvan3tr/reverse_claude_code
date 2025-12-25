var Jc = U((Ov0) => {
    Object.defineProperty(Ov0, "__esModule", {
        value: !0
    });
    Ov0.EmptyError = void 0;
    var uM9 = Gc();
    Ov0.EmptyError = uM9.createErrorClass(function(A) {
        return function() {
            A(this), this.name = "EmptyError", this.message = "no elements in sequence"
        }
    })
});
