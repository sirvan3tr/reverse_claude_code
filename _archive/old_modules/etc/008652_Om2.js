var Om2 = U((unZ, Lm2) => {
    Lm2.exports = function(Q, B, G) {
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
            z = "key" + Y,
            $ = "idx" + Y,
            L = D.dataLevel = Q.dataLevel + 1,
            N = "data" + L,
            M = "dataProperties" + Y,
            R = Object.keys(X || {}).filter(TA),
            j = Q.schema.patternProperties || {},
            P = Object.keys(j).filter(TA),
            b = Q.schema.additionalProperties,
            S = R.length || P.length,
            u = b === !1,
            g = typeof b == "object" && Object.keys(b).length,
            s = Q.opts.removeAdditional,
            c = u || g || s,
            v = Q.opts.ownProperties,
            d = Q.baseId,
            e = Q.schema.required;
        if (e && !(Q.opts.$data && e.$data) && e.length < Q.opts.loopRequired) var QA = Q.util.toHash(e);

        function TA(k1) {
            return k1 !== "__proto__"
        }
        if (Z += "var " + H + " = errors;var " + E + " = true;", v) Z += " var " + M + " = undefined;";
        if (c) {
            if (v) Z += " " + M + " = " + M + " || Object.keys(" + V + "); for (var " + $ + "=0; " + $ + "<" + M + ".length; " + $ + "++) { var " + z + " = " + M + "[" + $ + "]; ";
            else Z += " for (var " + z + " in " + V + ") { ";
            if (S) {
                if (Z += " var isAdditional" + Y + " = !(false ", R.length)
                    if (R.length > 8) Z += " || validate.schema" + I + ".hasOwnProperty(" + z + ") ";
                    else {
                        var wA = R;
                        if (wA) {
                            var zA, SA = -1,
                                _A = wA.length - 1;
                            while (SA < _A) zA = wA[SA += 1], Z += " || " + z + " == " + Q.util.toQuotedString(zA) + " "
                        }
                    } if (P.length) {
                    var YA = P;
                    if (YA) {
                        var RA, EA = -1,
                            xA = YA.length - 1;
                        while (EA < xA) RA = YA[EA += 1], Z += " || " + Q.usePattern(RA) + ".test(" + z + ") "
                    }
                }
                Z += " ); if (isAdditional" + Y + ") { "
            }
            if (s == "all") Z += " delete " + V + "[" + z + "]; ";
            else {
                var DA = Q.errorPath,
                    mA = "' + " + z + " + '";
                if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPathExpr(Q.errorPath, z, Q.opts.jsonPointers);
                if (u)
                    if (s) Z += " delete " + V + "[" + z + "]; ";
                    else {
                        Z += " " + E + " = false; ";
                        var AA = W;
                        W = Q.errSchemaPath + "/additionalProperties";
                        var WA = WA || [];
                        if (WA.push(Z), Z = "", Q.createErrors !== !1) {
                            if (Z += " { keyword: 'additionalProperties' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { additionalProperty: '" + mA + "' } ", Q.opts.messages !== !1) {
                                if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is an invalid additional property";
                                else Z += "should NOT have additional properties";
                                Z += "' "
                            }
                            if (Q.opts.verbose) Z += " , schema: false , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                            Z += " } "
                        } else Z += " {} ";
                        var qA = Z;
                        if (Z = WA.pop(), !Q.compositeRule && K)
                            if (Q.async) Z += " throw new ValidationError([" + qA + "]); ";
                            else Z += " validate.errors = [" + qA + "]; return false; ";
                        else Z += " var err = " + qA + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                        if (W = AA, K) Z += " break; "
                    }
                else if (g)
                    if (s == "failing") {
                        Z += " var " + H + " = errors;  ";
                        var $A = Q.compositeRule;
                        Q.compositeRule = D.compositeRule = !0, D.schema = b, D.schemaPath = Q.schemaPath + ".additionalProperties", D.errSchemaPath = Q.errSchemaPath + "/additionalProperties", D.errorPath = Q.opts._errorDataPathProperty ? Q.errorPath : Q.util.getPathExpr(Q.errorPath, z, Q.opts.jsonPointers);
                        var KA = V + "[" + z + "]";
                        D.dataPathArr[L] = z;
                        var CA = Q.validate(D);
                        if (D.baseId = d, Q.util.varOccurences(CA, N) < 2) Z += " " + Q.util.varReplace(CA, N, KA) + " ";
                        else Z += " var " + N + " = " + KA + "; " + CA + " ";
                        Z += " if (!" + E + ") { errors = " + H + "; if (validate.errors !== null) { if (errors) validate.errors.length = errors; else validate.errors = null; } delete " + V + "[" + z + "]; }  ", Q.compositeRule = D.compositeRule = $A
                    } else {
                        D.schema = b, D.schemaPath = Q.schemaPath + ".additionalProperties", D.errSchemaPath = Q.errSchemaPath + "/additionalProperties", D.errorPath = Q.opts._errorDataPathProperty ? Q.errorPath : Q.util.getPathExpr(Q.errorPath, z, Q.opts.jsonPointers);
                        var KA = V + "[" + z + "]";
                        D.dataPathArr[L] = z;
                        var CA = Q.validate(D);
                        if (D.baseId = d, Q.util.varOccurences(CA, N) < 2) Z += " " + Q.util.varReplace(CA, N, KA) + " ";
                        else Z += " var " + N + " = " + KA + "; " + CA + " ";
                        if (K) Z += " if (!" + E + ") break; "
                    } Q.errorPath = DA
            }
            if (S) Z += " } ";
            if (Z += " }  ", K) Z += " if (" + E + ") { ", F += "}"
        }
        var kA = Q.opts.useDefaults && !Q.compositeRule;
        if (R.length) {
            var fA = R;
            if (fA) {
                var zA, Q1 = -1,
                    W1 = fA.length - 1;
                while (Q1 < W1) {
                    zA = fA[Q1 += 1];
                    var MA = X[zA];
                    if (Q.opts.strictKeywords ? typeof MA == "object" && Object.keys(MA).length > 0 || MA === !1 : Q.util.schemaHasRules(MA, Q.RULES.all)) {
                        var tA = Q.util.getProperty(zA),
                            KA = V + tA,
                            m1 = kA && MA.default !== void 0;
                        D.schema = MA, D.schemaPath = I + tA, D.errSchemaPath = W + "/" + Q.util.escapeFragment(zA), D.errorPath = Q.util.getPath(Q.errorPath, zA, Q.opts.jsonPointers), D.dataPathArr[L] = Q.util.toQuotedString(zA);
                        var CA = Q.validate(D);
                        if (D.baseId = d, Q.util.varOccurences(CA, N) < 2) {
                            CA = Q.util.varReplace(CA, N, KA);
                            var _1 = KA
                        } else {
                            var _1 = N;
                            Z += " var " + N + " = " + KA + "; "
                        }
                        if (m1) Z += " " + CA + " ";
                        else {
                            if (QA && QA[zA]) {
                                if (Z += " if ( " + _1 + " === undefined ", v) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(zA) + "') ";
                                Z += ") { " + E + " = false; ";
                                var DA = Q.errorPath,
                                    AA = W,
                                    H0 = Q.util.escapeQuotes(zA);
                                if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPath(DA, zA, Q.opts.jsonPointers);
                                W = Q.errSchemaPath + "/required";
                                var WA = WA || [];
                                if (WA.push(Z), Z = "", Q.createErrors !== !1) {
                                    if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + H0 + "' } ", Q.opts.messages !== !1) {
                                        if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                                        else Z += "should have required property \\'" + H0 + "\\'";
                                        Z += "' "
                                    }
                                    if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                                    Z += " } "
                                } else Z += " {} ";
                                var qA = Z;
                                if (Z = WA.pop(), !Q.compositeRule && K)
                                    if (Q.async) Z += " throw new ValidationError([" + qA + "]); ";
                                    else Z += " validate.errors = [" + qA + "]; return false; ";
                                else Z += " var err = " + qA + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                                W = AA, Q.errorPath = DA, Z += " } else { "
                            } else if (K) {
                                if (Z += " if ( " + _1 + " === undefined ", v) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(zA) + "') ";
                                Z += ") { " + E + " = true; } else { "
                            } else {
                                if (Z += " if (" + _1 + " !== undefined ", v) Z += " &&   Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(zA) + "') ";
                                Z += " ) { "
                            }
                            Z += " " + CA + " } "
                        }
                    }
                    if (K) Z += " if (" + E + ") { ", F += "}"
                }
            }
        }
        if (P.length) {
            var AQ = P;
            if (AQ) {
                var RA, l0 = -1,
                    XQ = AQ.length - 1;
                while (l0 < XQ) {
                    RA = AQ[l0 += 1];
                    var MA = j[RA];
                    if (Q.opts.strictKeywords ? typeof MA == "object" && Object.keys(MA).length > 0 || MA === !1 : Q.util.schemaHasRules(MA, Q.RULES.all)) {
                        if (D.schema = MA, D.schemaPath = Q.schemaPath + ".patternProperties" + Q.util.getProperty(RA), D.errSchemaPath = Q.errSchemaPath + "/patternProperties/" + Q.util.escapeFragment(RA), v) Z += " " + M + " = " + M + " || Object.keys(" + V + "); for (var " + $ + "=0; " + $ + "<" + M + ".length; " + $ + "++) { var " + z + " = " + M + "[" + $ + "]; ";
                        else Z += " for (var " + z + " in " + V + ") { ";
                        Z += " if (" + Q.usePattern(RA) + ".test(" + z + ")) { ", D.errorPath = Q.util.getPathExpr(Q.errorPath, z, Q.opts.jsonPointers);
                        var KA = V + "[" + z + "]";
                        D.dataPathArr[L] = z;
                        var CA = Q.validate(D);
                        if (D.baseId = d, Q.util.varOccurences(CA, N) < 2) Z += " " + Q.util.varReplace(CA, N, KA) + " ";
                        else Z += " var " + N + " = " + KA + "; " + CA + " ";
                        if (K) Z += " if (!" + E + ") break; ";
                        if (Z += " } ", K) Z += " else " + E + " = true; ";
                        if (Z += " }  ", K) Z += " if (" + E + ") { ", F += "}"
                    }
                }
            }
        }
        if (K) Z += " " + F + " if (" + H + " == errors) {";
        return Z
    }
});
