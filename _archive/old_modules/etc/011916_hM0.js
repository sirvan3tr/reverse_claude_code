var hM0 = U((mX7) => {
    var {
        humanReadableArgName: uX7
    } = TD1();
    class pK9 {
        constructor() {
            this.helpWidth = void 0, this.sortSubcommands = !1, this.sortOptions = !1, this.showGlobalOptions = !1
        }
        visibleCommands(A) {
            let Q = A.commands.filter((G) => !G._hidden),
                B = A._getHelpCommand();
            if (B && !B._hidden) Q.push(B);
            if (this.sortSubcommands) Q.sort((G, Z) => {
                return G.name().localeCompare(Z.name())
            });
            return Q
        }
        compareOptions(A, Q) {
            let B = (G) => {
                return G.short ? G.short.replace(/^-/, "") : G.long.replace(/^--/, "")
            };
            return B(A).localeCompare(B(Q))
        }
        visibleOptions(A) {
            let Q = A.options.filter((G) => !G.hidden),
                B = A._getHelpOption();
            if (B && !B.hidden) {
                let G = B.short && A._findOption(B.short),
                    Z = B.long && A._findOption(B.long);
                if (!G && !Z) Q.push(B);
                else if (B.long && !Z) Q.push(A.createOption(B.long, B.description));
                else if (B.short && !G) Q.push(A.createOption(B.short, B.description))
            }
            if (this.sortOptions) Q.sort(this.compareOptions);
            return Q
        }
        visibleGlobalOptions(A) {
            if (!this.showGlobalOptions) return [];
            let Q = [];
            for (let B = A.parent; B; B = B.parent) {
                let G = B.options.filter((Z) => !Z.hidden);
                Q.push(...G)
            }
            if (this.sortOptions) Q.sort(this.compareOptions);
            return Q
        }
        visibleArguments(A) {
            if (A._argsDescription) A.registeredArguments.forEach((Q) => {
                Q.description = Q.description || A._argsDescription[Q.name()] || ""
            });
            if (A.registeredArguments.find((Q) => Q.description)) return A.registeredArguments;
            return []
        }
        subcommandTerm(A) {
            let Q = A.registeredArguments.map((B) => uX7(B)).join(" ");
            return A._name + (A._aliases[0] ? "|" + A._aliases[0] : "") + (A.options.length ? " [options]" : "") + (Q ? " " + Q : "")
        }
        optionTerm(A) {
            return A.flags
        }
        argumentTerm(A) {
            return A.name()
        }
        longestSubcommandTermLength(A, Q) {
            return Q.visibleCommands(A).reduce((B, G) => {
                return Math.max(B, Q.subcommandTerm(G).length)
            }, 0)
        }
        longestOptionTermLength(A, Q) {
            return Q.visibleOptions(A).reduce((B, G) => {
                return Math.max(B, Q.optionTerm(G).length)
            }, 0)
        }
        longestGlobalOptionTermLength(A, Q) {
            return Q.visibleGlobalOptions(A).reduce((B, G) => {
                return Math.max(B, Q.optionTerm(G).length)
            }, 0)
        }
        longestArgumentTermLength(A, Q) {
            return Q.visibleArguments(A).reduce((B, G) => {
                return Math.max(B, Q.argumentTerm(G).length)
            }, 0)
        }
        commandUsage(A) {
            let Q = A._name;
            if (A._aliases[0]) Q = Q + "|" + A._aliases[0];
            let B = "";
            for (let G = A.parent; G; G = G.parent) B = G.name() + " " + B;
            return B + Q + " " + A.usage()
        }
        commandDescription(A) {
            return A.description()
        }
        subcommandDescription(A) {
            return A.summary() || A.description()
        }
        optionDescription(A) {
            let Q = [];
            if (A.argChoices) Q.push(`choices: ${A.argChoices.map((B)=>JSON.stringify(B)).join(", ")}`);
            if (A.defaultValue !== void 0) {
                if (A.required || A.optional || A.isBoolean() && typeof A.defaultValue === "boolean") Q.push(`default: ${A.defaultValueDescription||JSON.stringify(A.defaultValue)}`)
            }
            if (A.presetArg !== void 0 && A.optional) Q.push(`preset: ${JSON.stringify(A.presetArg)}`);
            if (A.envVar !== void 0) Q.push(`env: ${A.envVar}`);
            if (Q.length > 0) return `${A.description} (${Q.join(", ")})`;
            return A.description
        }
        argumentDescription(A) {
            let Q = [];
            if (A.argChoices) Q.push(`choices: ${A.argChoices.map((B)=>JSON.stringify(B)).join(", ")}`);
            if (A.defaultValue !== void 0) Q.push(`default: ${A.defaultValueDescription||JSON.stringify(A.defaultValue)}`);
            if (Q.length > 0) {
                let B = `(${Q.join(", ")})`;
                if (A.description) return `${A.description} ${B}`;
                return B
            }
            return A.description
        }
        formatHelp(A, Q) {
            let B = Q.padWidth(A, Q),
                G = Q.helpWidth || 80,
                Z = 2,
                Y = 2;

            function J(D, F) {
                if (F) {
                    let E = `${D.padEnd(B+2)}${F}`;
                    return Q.wrap(E, G - 2, B + 2)
                }
                return D
            }

            function X(D) {
                return D.join(`
`).replace(/^/gm, " ".repeat(2))
            }
            let I = [`Usage: ${Q.commandUsage(A)}`, ""],
                W = Q.commandDescription(A);
            if (W.length > 0) I = I.concat([Q.wrap(W, G, 0), ""]);
            let K = Q.visibleArguments(A).map((D) => {
                return J(Q.argumentTerm(D), Q.argumentDescription(D))
            });
            if (K.length > 0) I = I.concat(["Arguments:", X(K), ""]);
            let V = Q.visibleOptions(A).map((D) => {
                return J(Q.optionTerm(D), Q.optionDescription(D))
            });
            if (V.length > 0) I = I.concat(["Options:", X(V), ""]);
            if (this.showGlobalOptions) {
                let D = Q.visibleGlobalOptions(A).map((F) => {
                    return J(Q.optionTerm(F), Q.optionDescription(F))
                });
                if (D.length > 0) I = I.concat(["Global Options:", X(D), ""])
            }
            let H = Q.visibleCommands(A).map((D) => {
                return J(Q.subcommandTerm(D), Q.subcommandDescription(D))
            });
            if (H.length > 0) I = I.concat(["Commands:", X(H), ""]);
            return I.join(`
`)
        }
        padWidth(A, Q) {
            return Math.max(Q.longestOptionTermLength(A, Q), Q.longestGlobalOptionTermLength(A, Q), Q.longestSubcommandTermLength(A, Q), Q.longestArgumentTermLength(A, Q))
        }
        wrap(A, Q, B, G = 40) {
            let Y = new RegExp(`[\\n][${" \\f\\t\\v   -   　\uFEFF"}]+`);
            if (A.match(Y)) return A;
            let J = Q - B;
            if (J < G) return A;
            let X = A.slice(0, B),
                I = A.slice(B).replace(`\r
`, `
`),
                W = " ".repeat(B),
                V = `\\s${"​"}`,
                H = new RegExp(`
|.{1,${J-1}}([${V}]|$)|[^${V}]+?([${V}]|$)`, "g"),
                D = I.match(H) || [];
            return X + D.map((F, E) => {
                if (F === `
`) return "";
                return (E > 0 ? W : "") + F.trimEnd()
            }).join(`
`)
        }
    }
    mX7.Help = pK9
});
