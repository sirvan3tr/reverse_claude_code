var jm2 = U((dnZ, _m2) => {
    _m2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "valid" + Y,
            D = Q.opts.$data && X && X.$data,
            F;
        if (D) Z += " var schema" + Y + " = " + Q.util.getData(X.$data, J, Q.dataPathArr) + "; ", F = "schema" + Y;
        else F = X;
        var E = "schema" + Y;
        if (!D)
            if (X.length < Q.opts.loopRequired && Q.schema.properties && Object.keys(Q.schema.properties).length) {
                var z = [],
                    $ = X;
                if ($) {
                    var L, N = -1,
                        M = $.length - 1;
                    while (N < M) {
                        L = $[N += 1];
                        var R = Q.schema.properties[L];
                        if (!(R && (Q.opts.strictKeywords ? typeof R == "object" && Object.keys(R).length > 0 || R === !1 : Q.util.schemaHasRules(R, Q.RULES.all)))) z[z.length] = L
                    }
                }
            } else var z = X;
        if (D || z.length) {
            var j = Q.errorPath,
                P = D || z.length >= Q.opts.loopRequired,
                b = Q.opts.ownProperties;
            if (K)
                if (Z += " var missing" + Y + "; ", P) {
                    if (!D) Z += " var " + E + " = validate.schema" + I + "; ";
                    var S = "i" + Y,
                        u = "schema" + Y + "[" + S + "]",
                        g = "' + " + u + " + '";
                    if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPathExpr(j, u, Q.opts.jsonPointers);
                    if (Z += " var " + H + " = true; ", D) Z += " if (schema" + Y + " === undefined) " + H + " = true; else if (!Array.isArray(schema" + Y + ")) " + H + " = false; else {";
                    if (Z += " for (var " + S + " = 0; " + S + " < " + E + ".length; " + S + "++) { " + H + " = " + V + "[" + E + "[" + S + "]] !== undefined ", b) Z += " &&   Object.prototype.hasOwnProperty.call(" + V + ", " + E + "[" + S + "]) ";
                    if (Z += "; if (!" + H + ") break; } ", D) Z += "  }  ";
                    Z += "  if (!" + H + ") {   ";
                    var s = s || [];
                    if (s.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + g + "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                            else Z += "should have required property \\'" + g + "\\'";
                            Z += "' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var c = Z;
                    if (Z = s.pop(), !Q.compositeRule && K)
                        if (Q.async) Z += " throw new ValidationError([" + c + "]); ";
                        else Z += " validate.errors = [" + c + "]; return false; ";
                    else Z += " var err = " + c + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    Z += " } else { "
                } else {
                    Z += " if ( ";
                    var v = z;
                    if (v) {
                        var d, S = -1,
                            e = v.length - 1;
                        while (S < e) {
                            if (d = v[S += 1], S) Z += " || ";
                            var QA = Q.util.getProperty(d),
                                TA = V + QA;
                            if (Z += " ( ( " + TA + " === undefined ", b) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(d) + "') ";
                            Z += ") && (missing" + Y + " = " + Q.util.toQuotedString(Q.opts.jsonPointers ? d : QA) + ") ) "
                        }
                    }
                    Z += ") {  ";
                    var u = "missing" + Y,
                        g = "' + " + u + " + '";
                    if (Q.opts._errorDataPathProperty) Q.errorPath = Q.opts.jsonPointers ? Q.util.getPathExpr(j, u, !0) : j + " + " + u;
                    var s = s || [];
                    if (s.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + g + "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                            else Z += "should have required property \\'" + g + "\\'";
                            Z += "' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var c = Z;
                    if (Z = s.pop(), !Q.compositeRule && K)
                        if (Q.async) Z += " throw new ValidationError([" + c + "]); ";
                        else Z += " validate.errors = [" + c + "]; return false; ";
                    else Z += " var err = " + c + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    Z += " } else { "
                }
            else if (P) {
                if (!D) Z += " var " + E + " = validate.schema" + I + "; ";
                var S = "i" + Y,
                    u = "schema" + Y + "[" + S + "]",
                    g = "' + " + u + " + '";
                if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPathExpr(j, u, Q.opts.jsonPointers);
                if (D) {
                    if (Z += " if (" + E + " && !Array.isArray(" + E + ")) {  var err =   ", Q.createErrors !== !1) {
                        if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + g + "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                            else Z += "should have required property \\'" + g + "\\'";
                            Z += "' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                        Z += " } "
                    } else Z += " {} ";
                    Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } else if (" + E + " !== undefined) { "
                }
                if (Z += " for (var " + S + " = 0; " + S + " < " + E + ".length; " + S + "++) { if (" + V + "[" + E + "[" + S + "]] === undefined ", b) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", " + E + "[" + S + "]) ";
                if (Z += ") {  var err =   ", Q.createErrors !== !1) {
                    if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + g + "' } ", Q.opts.messages !== !1) {
                        if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                        else Z += "should have required property \\'" + g + "\\'";
                        Z += "' "
                    }
                    if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                    Z += " } "
                } else Z += " {} ";
                if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } } ", D) Z += "  }  "
            } else {
                var wA = z;
                if (wA) {
                    var d, zA = -1,
                        SA = wA.length - 1;
                    while (zA < SA) {
                        d = wA[zA += 1];
                        var QA = Q.util.getProperty(d),
                            g = Q.util.escapeQuotes(d),
                            TA = V + QA;
                        if (Q.opts._errorDataPathProperty) Q.errorPath = Q.util.getPath(j, d, Q.opts.jsonPointers);
                        if (Z += " if ( " + TA + " === undefined ", b) Z += " || ! Object.prototype.hasOwnProperty.call(" + V + ", '" + Q.util.escapeQuotes(d) + "') ";
                        if (Z += ") {  var err =   ", Q.createErrors !== !1) {
                            if (Z += " { keyword: 'required' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { missingProperty: '" + g + "' } ", Q.opts.messages !== !1) {
                                if (Z += " , message: '", Q.opts._errorDataPathProperty) Z += "is a required property";
                                else Z += "should have required property \\'" + g + "\\'";
                                Z += "' "
                            }
                            if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                            Z += " } "
                        } else Z += " {} ";
                        Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } "
                    }
                }
            }
            Q.errorPath = j
        } else if (K) Z += " if (true) {";
        return Z
    }
});
