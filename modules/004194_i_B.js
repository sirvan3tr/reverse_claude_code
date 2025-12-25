var i_B = U((iNG, l_B) => {
    var XQ1 = null,
        HD3 = /(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])/,
        DD3 = /(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)/,
        FD3 = function(A) {
            var Q = {
                strict: !1,
                storeAsString: !1,
                alwaysParseAsBig: !1,
                useNativeBigInt: !1,
                protoAction: "error",
                constructorAction: "error"
            };
            if (A !== void 0 && A !== null) {
                if (A.strict === !0) Q.strict = !0;
                if (A.storeAsString === !0) Q.storeAsString = !0;
                if (Q.alwaysParseAsBig = A.alwaysParseAsBig === !0 ? A.alwaysParseAsBig : !1, Q.useNativeBigInt = A.useNativeBigInt === !0 ? A.useNativeBigInt : !1, typeof A.constructorAction < "u")
                    if (A.constructorAction === "error" || A.constructorAction === "ignore" || A.constructorAction === "preserve") Q.constructorAction = A.constructorAction;
                    else throw Error(`Incorrect value for constructorAction option, must be "error", "ignore" or undefined but passed ${A.constructorAction}`);
                if (typeof A.protoAction < "u")
                    if (A.protoAction === "error" || A.protoAction === "ignore" || A.protoAction === "preserve") Q.protoAction = A.protoAction;
                    else throw Error(`Incorrect value for protoAction option, must be "error", "ignore" or undefined but passed ${A.protoAction}`)
            }
            var B, G, Z = {
                    '"': '"',
                    "\\": "\\",
                    "/": "/",
                    b: "\b",
                    f: "\f",
                    n: `
`,
                    r: "\r",
                    t: "\t"
                },
                Y, J = function(E) {
                    throw {
                        name: "SyntaxError",
                        message: E,
                        at: B,
                        text: Y
                    }
                },
                X = function(E) {
                    if (E && E !== G) J("Expected '" + E + "' instead of '" + G + "'");
                    return G = Y.charAt(B), B += 1, G
                },
                I = function() {
                    var E, z = "";
                    if (G === "-") z = "-", X("-");
                    while (G >= "0" && G <= "9") z += G, X();
                    if (G === ".") {
                        z += ".";
                        while (X() && G >= "0" && G <= "9") z += G
                    }
                    if (G === "e" || G === "E") {
                        if (z += G, X(), G === "-" || G === "+") z += G, X();
                        while (G >= "0" && G <= "9") z += G, X()
                    }
                    if (E = +z, !isFinite(E)) J("Bad number");
                    else {
                        if (XQ1 == null) XQ1 = mr1();
                        if (z.length > 15) return Q.storeAsString ? z : Q.useNativeBigInt ? BigInt(z) : new XQ1(z);
                        else return !Q.alwaysParseAsBig ? E : Q.useNativeBigInt ? BigInt(E) : new XQ1(E)
                    }
                },
                W = function() {
                    var E, z, $ = "",
                        L;
                    if (G === '"') {
                        var N = B;
                        while (X()) {
                            if (G === '"') {
                                if (B - 1 > N) $ += Y.substring(N, B - 1);
                                return X(), $
                            }
                            if (G === "\\") {
                                if (B - 1 > N) $ += Y.substring(N, B - 1);
                                if (X(), G === "u") {
                                    L = 0;
                                    for (z = 0; z < 4; z += 1) {
                                        if (E = parseInt(X(), 16), !isFinite(E)) break;
                                        L = L * 16 + E
                                    }
                                    $ += String.fromCharCode(L)
                                } else if (typeof Z[G] === "string") $ += Z[G];
                                else break;
                                N = B
                            }
                        }
                    }
                    J("Bad string")
                },
                K = function() {
                    while (G && G <= " ") X()
                },
                V = function() {
                    switch (G) {
                        case "t":
                            return X("t"), X("r"), X("u"), X("e"), !0;
                        case "f":
                            return X("f"), X("a"), X("l"), X("s"), X("e"), !1;
                        case "n":
                            return X("n"), X("u"), X("l"), X("l"), null
                    }
                    J("Unexpected '" + G + "'")
                },
                H, D = function() {
                    var E = [];
                    if (G === "[") {
                        if (X("["), K(), G === "]") return X("]"), E;
                        while (G) {
                            if (E.push(H()), K(), G === "]") return X("]"), E;
                            X(","), K()
                        }
                    }
                    J("Bad array")
                },
                F = function() {
                    var E, z = Object.create(null);
                    if (G === "{") {
                        if (X("{"), K(), G === "}") return X("}"), z;
                        while (G) {
                            if (E = W(), K(), X(":"), Q.strict === !0 && Object.hasOwnProperty.call(z, E)) J('Duplicate key "' + E + '"');
                            if (HD3.test(E) === !0)
                                if (Q.protoAction === "error") J("Object contains forbidden prototype property");
                                else if (Q.protoAction === "ignore") H();
                            else z[E] = H();
                            else if (DD3.test(E) === !0)
                                if (Q.constructorAction === "error") J("Object contains forbidden constructor property");
                                else if (Q.constructorAction === "ignore") H();
                            else z[E] = H();
                            else z[E] = H();
                            if (K(), G === "}") return X("}"), z;
                            X(","), K()
                        }
                    }
                    J("Bad object")
                };
            return H = function() {
                    switch (K(), G) {
                        case "{":
                            return F();
                        case "[":
                            return D();
                        case '"':
                            return W();
                        case "-":
                            return I();
                        default:
                            return G >= "0" && G <= "9" ? I() : V()
                    }
                },
                function(E, z) {
                    var $;
                    if (Y = E + "", B = 0, G = " ", $ = H(), K(), G) J("Syntax error");
                    return typeof z === "function" ? function L(N, M) {
                        var R, j, P = N[M];
                        if (P && typeof P === "object") Object.keys(P).forEach(function(b) {
                            if (j = L(P, b), j !== void 0) P[b] = j;
                            else delete P[b]
                        });
                        return z.call(N, M, P)
                    }({
                        "": $
                    }, "") : $
                }
        };
    l_B.exports = FD3
});
