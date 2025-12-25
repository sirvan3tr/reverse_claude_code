var an2 = U((in2) => {
    Object.defineProperty(in2, "__esModule", {
        value: !0
    });
    in2.validateSettings = void 0;
    var ze5 = Ks(),
        Ce5 = (A) => {
            if (!A.writeKey) throw new ze5.ValidationError("writeKey", "writeKey is missing.")
        };
    in2.validateSettings = Ce5
});
