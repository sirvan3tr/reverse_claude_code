var OE1 = U((CS0) => {
    Object.defineProperty(CS0, "__esModule", {
        value: !0
    });
    CS0.UnsubscriptionError = void 0;
    var dq9 = Gc();
    CS0.UnsubscriptionError = dq9.createErrorClass(function(A) {
        return function(B) {
            A(this), this.message = B ? B.length + ` errors occurred during unsubscription:
` + B.map(function(G, Z) {
                return Z + 1 + ") " + G.toString()
            }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = B
        }
    })
});
