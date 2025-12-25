var au2 = U((LnZ, nu2) => {
    nu2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "valid" + Y,
            D = "errs__" + Y,
            F = Q.util.copy(Q),
            E = "";
        F.level++;
        var z = "valid" + F.level,
            $ = X.every(function(b) {
                return Q.opts.strictKeywords ? typeof b == "object" && Object.keys(b).length > 0 || b === !1 : Q.util.schemaHasRules(b, Q.RULES.all)
            });
        if ($) {
            var L = F.baseId;
            Z += " var " + D + " = errors; var " + H + " = false;  ";
            var N = Q.compositeRule;
            Q.compositeRule = F.compositeRule = !0;
            var M = X;
            if (M) {
                var R, j = -1,
                    P = M.length - 1;
                while (j < P) R = M[j += 1], F.schema = R, F.schemaPath = I + "[" + j + "]", F.errSchemaPath = W + "/" + j, Z += "  " + Q.validate(F) + " ", F.baseId = L, Z += " " + H + " = " + H + " || " + z + "; if (!" + H + ") { ", E += "}"
            }
            if (Q.compositeRule = F.compositeRule = N, Z += " " + E + " if (!" + H + ") {   var err =   ", Q.createErrors !== !1) {
                if (Z += " { keyword: 'anyOf' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: 'should match some schema in anyOf' ";
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError(vErrors); ";
                else Z += " validate.errors = vErrors; return false; ";
            if (Z += " } else {  errors = " + D + "; if (vErrors !== null) { if (" + D + ") vErrors.length = " + D + "; else vErrors = null; } ", Q.opts.allErrors) Z += " } "
        } else if (K) Z += " if (true) { ";
        return Z
    }
});
