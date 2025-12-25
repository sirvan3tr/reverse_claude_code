var iu2 = U((NnZ, lu2) => {
    lu2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.schema[B],
            J = Q.schemaPath + Q.util.getProperty(B),
            X = Q.errSchemaPath + "/" + B,
            I = !Q.opts.allErrors,
            W = Q.util.copy(Q),
            K = "";
        W.level++;
        var V = "valid" + W.level,
            H = W.baseId,
            D = !0,
            F = Y;
        if (F) {
            var E, z = -1,
                $ = F.length - 1;
            while (z < $)
                if (E = F[z += 1], Q.opts.strictKeywords ? typeof E == "object" && Object.keys(E).length > 0 || E === !1 : Q.util.schemaHasRules(E, Q.RULES.all)) {
                    if (D = !1, W.schema = E, W.schemaPath = J + "[" + z + "]", W.errSchemaPath = X + "/" + z, Z += "  " + Q.validate(W) + " ", W.baseId = H, I) Z += " if (" + V + ") { ", K += "}"
                }
        }
        if (I)
            if (D) Z += " if (true) { ";
            else Z += " " + K.slice(0, -1) + " ";
        return Z
    }
});
