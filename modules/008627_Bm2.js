var Bm2 = U((_nZ, Qm2) => {
    Qm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "errs__" + Y,
            D = Q.util.copy(Q),
            F = "";
        D.level++;
        var E = "valid" + D.level,
            z = {},
            $ = {},
            L = Q.opts.ownProperties;
        for (j in X) {
            if (j == "__proto__") continue;
            var N = X[j],
                M = Array.isArray(N) ? $ : z;
            M[j] = N
        }
        Z += "var " + H + " = errors;";
        var R = Q.errorPath;
        Z += "var missing" + Y + ";";
        for (var j in $)
            if (M = $[j], M.length) {
                if (Z += " if ( " + V + Q.util.getProperty(j) + " !== undefined ", L) Z += " && Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(j) + "') ";
                if (K) {
                    Z += " && ( ";
                    var P = M;
                    if (P) {
                        var b, S = -1,
                            u = P.length - 1;
                        while (S < u) {
                            if (b = P[S += 1], S) Z += " || ";
                            var g = Q.util.getProperty(b),
                                s = V + g;
                            if (Z += " ( ( " + s + " === undefined ", L) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(b) + "') ";
                            Z += ") && (missing" + Y + " = " + Q.util.toQuotedString(Q.opts.jsonPointers ? b : g) + ") ) "
                        }
                    }
                    Z += ")) {  ";
                    var c = "missing" + Y,
                        v = "' + " + c + " + '";
                    if (Q.opts._errorDataPathProperty) Q.errorPath = Q.opts.jsonPointers ? Q.util.getPathExpr(R, c, !0) : R + " + " + c;
                    var d = d || [];
                    if (d.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { property: '" + Q.util.escapeQuotes(j) + "', missingProperty: '" + v + "', depsCount: " + M.length + ", deps: '" + Q.util.escapeQuotes(M.length == 1 ? M[0] : M.join(", ")) + "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: 'should have ", M.length == 1) Z += "property " + Q.util.escapeQuotes(M[0]);
                            else Z += "properties " + Q.util.escapeQuotes(M.join(", "));
                            Z += " when property " + Q.util.escapeQuotes(j) + " is present' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var e = Z;
                    if (Z = d.pop(), !Q.compositeRule && K)
                        if (Q.async) Z += " throw new ValidationError([" + e + "]); ";
                        else Z += " validate.errors = [" + e + "]; return false; ";
                    else Z += " var err = " + e + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
                } else {
                    Z += " ) { ";
                    var QA = M;
                    if (QA) {
                        var b, TA = -1,
                            wA = QA.length - 1;
                        while (TA < wA) {
                            b = QA[TA += 1];
                            var g = Q.util.getProperty(b),
                                v = Q.util.escapeQuotes(b),
                                s = V + g;
                            if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPath(R, b, Q.opts.jsonPointers);
                            if (Z += " if ( " + s + " === undefined ", L) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(b) + "') ";
                            if (Z += ") {  var err =   ", Q.createErrors !== !1) {
                                if (Z += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { property: '" + Q.util.escapeQuotes(j) + "', missingProperty: '" + v + "', depsCount: " + M.length + ", deps: '" + Q.util.escapeQuotes(M.length == 1 ? M[0] : M.join(", ")) + "' } ", Q.opts.messages !== !1) {
                                    if (Z += " , message: 'should have ", M.length == 1) Z += "property " + Q.util.escapeQuotes(M[0]);
                                    else Z += "properties " + Q.util.escapeQuotes(M.join(", "));
                                    Z += " when property " + Q.util.escapeQuotes(j) + " is present' "
                                }
                                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                                Z += " } "
                            } else Z += " {} ";
                            Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } "
                        }
                    }
                }
                if (Z += " }   ", K) F += "}", Z += " else { "
            } Q.errorPath = R;
        var zA = D.baseId;
        for (var j in z) {
            var N = z[j];
            if (Q.opts.strictKeywords ? typeof N == "object" && Object.keys(N).length > 0 || N === !1 : Q.util.schemaHasRules(N, Q.RULES.all)) {
                if (Z += " " + E + " = true; if ( " + V + Q.util.getProperty(j) + " !== undefined ", L) Z += " && Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(j) + "') ";
                if (Z += ") { ", D.schema = N, D.schemaPath = I + Q.util.getProperty(j), D.errSchemaPath = W + "/" + Q.util.escapeFragment(j), Z += "  " + Q.validate(D) + " ", D.baseId = zA, Z += " }  ", K) Z += " if (" + E + ") { ", F += "}"
            }
        }
        if (K) Z += "   " + F + " if (" + H + " == errors) {";
        return Z
    }
});
