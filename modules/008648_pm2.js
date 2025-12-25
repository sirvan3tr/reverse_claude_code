var pm2 = U((anZ, dm2) => {
    dm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V, H = "data" + (J || ""),
            D = "valid" + Y,
            F = "errs__" + Y,
            E = Q.opts.$data && X && X.$data,
            z;
        if (E) Z += " var schema" + Y + " = " + Q.util.getData(X.$data, J, Q.dataPathArr) + "; ", z = "schema" + Y;
        else z = X;
        var $ = this,
            L = "definition" + Y,
            N = $.definition,
            M = "",
            R, j, P, b, S;
        if (E && N.$data) {
            S = "keywordValidate" + Y;
            var u = N.validateSchema;
            Z += " var " + L + " = RULES.custom['" + B + "'].definition; var " + S + " = " + L + ".validate;"
        } else {
            if (b = Q.useCustomRule($, X, Q.schema, Q), !b) return;
            z = "validate.schema" + I, S = b.code, R = N.compile, j = N.inline, P = N.macro
        }
        var g = S + ".errors",
            s = "i" + Y,
            c = "ruleErr" + Y,
            v = N.async;
        if (v && !Q.async) throw Error("async keyword in sync schema");
        if (!(j || P)) Z += "" + g + " = null;";
        if (Z += "var " + F + " = errors;var " + D + ";", E && N.$data) {
            if (M += "}", Z += " if (" + z + " === undefined) { " + D + " = true; } else { ", u) M += "}", Z += " " + D + " = " + L + ".validateSchema(" + z + "); if (" + D + ") { "
        }
        if (j)
            if (N.statements) Z += " " + b.validate + " ";
            else Z += " " + D + " = " + b.validate + "; ";
        else if (P) {
            var d = Q.util.copy(Q),
                M = "";
            d.level++;
            var e = "valid" + d.level;
            d.schema = b.validate, d.schemaPath = "";
            var QA = Q.compositeRule;
            Q.compositeRule = d.compositeRule = !0;
            var TA = Q.validate(d).replace(/validate\.schema/g, S);
            Q.compositeRule = d.compositeRule = QA, Z += " " + TA
        } else {
            var wA = wA || [];
            if (wA.push(Z), Z = "", Z += "  " + S + ".call( ", Q.opts.passContext) Z += "this";
            else Z += "self";
            if (R || N.schema === !1) Z += " , " + H + " ";
            else Z += " , " + z + " , " + H + " , validate.schema" + Q.schemaPath + " ";
            if (Z += " , (dataPath || '')", Q.errorPath != '""') Z += " + " + Q.errorPath;
            var zA = J ? "data" + (J - 1 || "") : "parentData",
                SA = J ? Q.dataPathArr[J] : "parentDataProperty";
            Z += " , " + zA + " , " + SA + " , rootData )  ";
            var _A = Z;
            if (Z = wA.pop(), N.errors === !1) {
                if (Z += " " + D + " = ", v) Z += "await ";
                Z += "" + _A + "; "
            } else if (v) g = "customErrors" + Y, Z += " var " + g + " = null; try { " + D + " = await " + _A + "; } catch (e) { " + D + " = false; if (e instanceof ValidationError) " + g + " = e.errors; else throw e; } ";
            else Z += " " + g + " = null; " + D + " = " + _A + "; "
        }
        if (N.modifying) Z += " if (" + zA + ") " + H + " = " + zA + "[" + SA + "];";
        if (Z += "" + M, N.valid) {
            if (K) Z += " if (true) { "
        } else {
            if (Z += " if ( ", N.valid === void 0)
                if (Z += " !", P) Z += "" + e;
                else Z += "" + D;
            else Z += " " + !N.valid + " ";
            Z += ") { ", V = $.keyword;
            var wA = wA || [];
            wA.push(Z), Z = "";
            var wA = wA || [];
            if (wA.push(Z), Z = "", Q.createErrors !== !1) {
                if (Z += " { keyword: '" + (V || "custom") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { keyword: '" + $.keyword + "' } ", Q.opts.messages !== !1) Z += ` , message: 'should pass "` + $.keyword + `" keyword validation' `;
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + H + " ";
                Z += " } "
            } else Z += " {} ";
            var YA = Z;
            if (Z = wA.pop(), !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError([" + YA + "]); ";
                else Z += " validate.errors = [" + YA + "]; return false; ";
            else Z += " var err = " + YA + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            var RA = Z;
            if (Z = wA.pop(), j)
                if (N.errors) {
                    if (N.errors != "full") {
                        if (Z += "  for (var " + s + "=" + F + "; " + s + "<errors; " + s + "++) { var " + c + " = vErrors[" + s + "]; if (" + c + ".dataPath === undefined) " + c + ".dataPath = (dataPath || '') + " + Q.errorPath + "; if (" + c + ".schemaPath === undefined) { " + c + '.schemaPath = "' + W + '"; } ', Q.opts.verbose) Z += " " + c + ".schema = " + z + "; " + c + ".data = " + H + "; ";
                        Z += " } "
                    }
                } else if (N.errors === !1) Z += " " + RA + " ";
            else {
                if (Z += " if (" + F + " == errors) { " + RA + " } else {  for (var " + s + "=" + F + "; " + s + "<errors; " + s + "++) { var " + c + " = vErrors[" + s + "]; if (" + c + ".dataPath === undefined) " + c + ".dataPath = (dataPath || '') + " + Q.errorPath + "; if (" + c + ".schemaPath === undefined) { " + c + '.schemaPath = "' + W + '"; } ', Q.opts.verbose) Z += " " + c + ".schema = " + z + "; " + c + ".data = " + H + "; ";
                Z += " } } "
            } else if (P) {
                if (Z += "   var err =   ", Q.createErrors !== !1) {
                    if (Z += " { keyword: '" + (V || "custom") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { keyword: '" + $.keyword + "' } ", Q.opts.messages !== !1) Z += ` , message: 'should pass "` + $.keyword + `" keyword validation' `;
                    if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + H + " ";
                    Z += " } "
                } else Z += " {} ";
                if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !Q.compositeRule && K)
                    if (Q.async) Z += " throw new ValidationError(vErrors); ";
                    else Z += " validate.errors = vErrors; return false; "
            } else if (N.errors === !1) Z += " " + RA + " ";
            else {
                if (Z += " if (Array.isArray(" + g + ")) { if (vErrors === null) vErrors = " + g + "; else vErrors = vErrors.concat(" + g + "); errors = vErrors.length;  for (var " + s + "=" + F + "; " + s + "<errors; " + s + "++) { var " + c + " = vErrors[" + s + "]; if (" + c + ".dataPath === undefined) " + c + ".dataPath = (dataPath || '') + " + Q.errorPath + ";  " + c + '.schemaPath = "' + W + '";  ', Q.opts.verbose) Z += " " + c + ".schema = " + z + "; " + c + ".data = " + H + "; ";
                Z += " } } else { " + RA + " } "
            }
            if (Z += " } ", K) Z += " else { "
        }
        return Z
    }
});
