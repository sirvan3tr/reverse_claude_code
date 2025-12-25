var $m2 = U((fnZ, Cm2) => {
    Cm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "errs__" + Y,
            D = Q.util.copy(Q);
        D.level++;
        var F = "valid" + D.level;
        if (Q.opts.strictKeywords ? typeof X == "object" && Object.keys(X).length > 0 || X === !1 : Q.util.schemaHasRules(X, Q.RULES.all)) {
            D.schema = X, D.schemaPath = I, D.errSchemaPath = W, Z += " var " + H + " = errors;  ";
            var E = Q.compositeRule;
            Q.compositeRule = D.compositeRule = !0, D.createErrors = !1;
            var z;
            if (D.opts.allErrors) z = D.opts.allErrors, D.opts.allErrors = !1;
            if (Z += " " + Q.validate(D) + " ", D.createErrors = !0, z) D.opts.allErrors = z;
            Q.compositeRule = D.compositeRule = E, Z += " if (" + F + ") {   ";
            var $ = $ || [];
            if ($.push(Z), Z = "", Q.createErrors !== !1) {
                if (Z += " { keyword: 'not' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: 'should NOT be valid' ";
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            var L = Z;
            if (Z = $.pop(), !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError([" + L + "]); ";
                else Z += " validate.errors = [" + L + "]; return false; ";
            else Z += " var err = " + L + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (Z += " } else {  errors = " + H + "; if (vErrors !== null) { if (" + H + ") vErrors.length = " + H + "; else vErrors = null; } ", Q.opts.allErrors) Z += " } "
        } else {
            if (Z += "  var err =   ", Q.createErrors !== !1) {
                if (Z += " { keyword: 'not' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: 'should NOT be valid' ";
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", K) Z += " if (false) { "
        }
        return Z
    }
});
