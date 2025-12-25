var vI0 = U((Cz2) => {
    var fU5 = Cz2,
        hU5 = DZ1();
    fU5[".google.protobuf.Any"] = {
        fromObject: function(A) {
            if (A && A["@type"]) {
                var Q = A["@type"].substring(A["@type"].lastIndexOf("/") + 1),
                    B = this.lookup(Q);
                if (B) {
                    var G = A["@type"].charAt(0) === "." ? A["@type"].slice(1) : A["@type"];
                    if (G.indexOf("/") === -1) G = "/" + G;
                    return this.create({
                        type_url: G,
                        value: B.encode(B.fromObject(A)).finish()
                    })
                }
            }
            return this.fromObject(A)
        },
        toObject: function(A, Q) {
            var B = "type.googleapis.com/",
                G = "",
                Z = "";
            if (Q && Q.json && A.type_url && A.value) {
                Z = A.type_url.substring(A.type_url.lastIndexOf("/") + 1), G = A.type_url.substring(0, A.type_url.lastIndexOf("/") + 1);
                var Y = this.lookup(Z);
                if (Y) A = Y.decode(A.value)
            }
            if (!(A instanceof this.ctor) && A instanceof hU5) {
                var J = A.$type.toObject(A, Q),
                    X = A.$type.fullName[0] === "." ? A.$type.fullName.slice(1) : A.$type.fullName;
                if (G === "") G = B;
                return Z = G + X, J["@type"] = Z, J
            }
            return this.toObject(A, Q)
        }
    }
});
