var Im2 = U((PnZ, Xm2) => {
    Xm2.exports = function(Q, B, G) {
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
            F = Q.util.copy(Q);
        F.level++;
        var E = "valid" + F.level,
            z = Q.schema.then,
            $ = Q.schema.else,
            L = z !== void 0 && (Q.opts.strictKeywords ? typeof z == "object" && Object.keys(z).length > 0 || z === !1 : Q.util.schemaHasRules(z, Q.RULES.all)),
            N = $ !== void 0 && (Q.opts.strictKeywords ? typeof $ == "object" && Object.keys($).length > 0 || $ === !1 : Q.util.schemaHasRules($, Q.RULES.all)),
            M = F.baseId;
        if (L || N) {
            var R;
            F.createErrors = !1, F.schema = X, F.schemaPath = I, F.errSchemaPath = W, Z += " var " + D + " = errors; var " + H + " = true;  ";
            var j = Q.compositeRule;
            if (Q.compositeRule = F.compositeRule = !0, Z += "  " + Q.validate(F) + " ", F.baseId = M, F.createErrors = !0, Z += "  errors = " + D + "; if (vErrors !== null) { if (" + D + ") vErrors.length = " + D + "; else vErrors = null; }  ", Q.compositeRule = F.compositeRule = j, L) {
                if (Z += " if (" + E + ") {  ", F.schema = Q.schema.then, F.schemaPath = Q.schemaPath + ".then", F.errSchemaPath = Q.errSchemaPath + "/then", Z += "  " + Q.validate(F) + " ", F.baseId = M, Z += " " + H + " = " + E + "; ", L && N) R = "ifClause" + Y, Z += " var " + R + " = 'then'; ";
                else R = "'then'";
                if (Z += " } ", N) Z += " else { "
            } else Z += " if (!" + E + ") { ";
            if (N) {
                if (F.schema = Q.schema.else, F.schemaPath = Q.schemaPath + ".else", F.errSchemaPath = Q.errSchemaPath + "/else", Z += "  " + Q.validate(F) + " ", F.baseId = M, Z += " " + H + " = " + E + "; ", L && N) R = "ifClause" + Y, Z += " var " + R + " = 'else'; ";
                else R = "'else'";
                Z += " } "
            }
            if (Z += " if (!" + H + ") {   var err =   ", Q.createErrors !== !1) {
                if (Z += " { keyword: 'if' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { failingKeyword: " + R + " } ", Q.opts.messages !== !1) Z += ` , message: 'should match "' + ` + R + ` + '" schema' `;
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError(vErrors); ";
                else Z += " validate.errors = vErrors; return false; ";
            if (Z += " }   ", K) Z += " else { "
        } else if (K) Z += " if (true) { ";
        return Z
    }
});
