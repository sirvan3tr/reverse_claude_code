var wm2 = U((hnZ, Um2) => {
    Um2.exports = function(Q, B, G) {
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
            $ = F.baseId,
            L = "prevValid" + Y,
            N = "passingSchemas" + Y;
        Z += "var " + D + " = errors , " + L + " = false , " + H + " = false , " + N + " = null; ";
        var M = Q.compositeRule;
        Q.compositeRule = F.compositeRule = !0;
        var R = X;
        if (R) {
            var j, P = -1,
                b = R.length - 1;
            while (P < b) {
                if (j = R[P += 1], Q.opts.strictKeywords ? typeof j == "object" && Object.keys(j).length > 0 || j === !1 : Q.util.schemaHasRules(j, Q.RULES.all)) F.schema = j, F.schemaPath = I + "[" + P + "]", F.errSchemaPath = W + "/" + P, Z += "  " + Q.validate(F) + " ", F.baseId = $;
                else Z += " var " + z + " = true; ";
                if (P) Z += " if (" + z + " && " + L + ") { " + H + " = false; " + N + " = [" + N + ", " + P + "]; } else { ", E += "}";
                Z += " if (" + z + ") { " + H + " = " + L + " = true; " + N + " = " + P + "; }"
            }
        }
        if (Q.compositeRule = F.compositeRule = M, Z += "" + E + "if (!" + H + ") {   var err =   ", Q.createErrors !== !1) {
            if (Z += " { keyword: 'oneOf' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { passingSchemas: " + N + " } ", Q.opts.messages !== !1) Z += " , message: 'should match exactly one schema in oneOf' ";
            if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
            Z += " } "
        } else Z += " {} ";
        if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !Q.compositeRule && K)
            if (Q.async) Z += " throw new ValidationError(vErrors); ";
            else Z += " validate.errors = vErrors; return false; ";
        if (Z += "} else {  errors = " + D + "; if (vErrors !== null) { if (" + D + ") vErrors.length = " + D + "; else vErrors = null; }", Q.opts.allErrors) Z += " } ";
        return Z
    }
});
