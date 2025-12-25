var rK9 = U((ZI7) => {
    var eX7 = LA("node:events").EventEmitter,
        uM0 = LA("node:child_process"),
        Zp = LA("node:path"),
        mM0 = LA("node:fs"),
        hI = LA("node:process"),
        {
            Argument: AI7,
            humanReadableArgName: QI7
        } = TD1(),
        {
            CommanderError: dM0
        } = LfA(),
        {
            Help: BI7
        } = hM0(),
        {
            Option: nK9,
            DualOptions: GI7
        } = gM0(),
        {
            suggestSimilar: aK9
        } = iK9();
    class pM0 extends eX7 {
        constructor(A) {
            super();
            this.commands = [], this.options = [], this.parent = null, this._allowUnknownOption = !1, this._allowExcessArguments = !0, this.registeredArguments = [], this._args = this.registeredArguments, this.args = [], this.rawArgs = [], this.processedArgs = [], this._scriptPath = null, this._name = A || "", this._optionValues = {}, this._optionValueSources = {}, this._storeOptionsAsProperties = !1, this._actionHandler = null, this._executableHandler = !1, this._executableFile = null, this._executableDir = null, this._defaultCommandName = null, this._exitCallback = null, this._aliases = [], this._combineFlagAndOptionalValue = !0, this._description = "", this._summary = "", this._argsDescription = void 0, this._enablePositionalOptions = !1, this._passThroughOptions = !1, this._lifeCycleHooks = {}, this._showHelpAfterError = !1, this._showSuggestionAfterError = !0, this._outputConfiguration = {
                writeOut: (Q) => hI.stdout.write(Q),
                writeErr: (Q) => hI.stderr.write(Q),
                getOutHelpWidth: () => hI.stdout.isTTY ? hI.stdout.columns : void 0,
                getErrHelpWidth: () => hI.stderr.isTTY ? hI.stderr.columns : void 0,
                outputError: (Q, B) => B(Q)
            }, this._hidden = !1, this._helpOption = void 0, this._addImplicitHelpCommand = void 0, this._helpCommand = void 0, this._helpConfiguration = {}
        }
        copyInheritedSettings(A) {
            return this._outputConfiguration = A._outputConfiguration, this._helpOption = A._helpOption, this._helpCommand = A._helpCommand, this._helpConfiguration = A._helpConfiguration, this._exitCallback = A._exitCallback, this._storeOptionsAsProperties = A._storeOptionsAsProperties, this._combineFlagAndOptionalValue = A._combineFlagAndOptionalValue, this._allowExcessArguments = A._allowExcessArguments, this._enablePositionalOptions = A._enablePositionalOptions, this._showHelpAfterError = A._showHelpAfterError, this._showSuggestionAfterError = A._showSuggestionAfterError, this
        }
        _getCommandAndAncestors() {
            let A = [];
            for (let Q = this; Q; Q = Q.parent) A.push(Q);
            return A
        }
        command(A, Q, B) {
            let G = Q,
                Z = B;
            if (typeof G === "object" && G !== null) Z = G, G = null;
            Z = Z || {};
            let [, Y, J] = A.match(/([^ ]+) *(.*)/), X = this.createCommand(Y);
            if (G) X.description(G), X._executableHandler = !0;
            if (Z.isDefault) this._defaultCommandName = X._name;
            if (X._hidden = !!(Z.noHelp || Z.hidden), X._executableFile = Z.executableFile || null, J) X.arguments(J);
            if (this._registerCommand(X), X.parent = this, X.copyInheritedSettings(this), G) return this;
            return X
        }
        createCommand(A) {
            return new pM0(A)
        }
        createHelp() {
            return Object.assign(new BI7, this.configureHelp())
        }
        configureHelp(A) {
            if (A === void 0) return this._helpConfiguration;
            return this._helpConfiguration = A, this
        }
        configureOutput(A) {
            if (A === void 0) return this._outputConfiguration;
            return Object.assign(this._outputConfiguration, A), this
        }
        showHelpAfterError(A = !0) {
            if (typeof A !== "string") A = !!A;
            return this._showHelpAfterError = A, this
        }
        showSuggestionAfterError(A = !0) {
            return this._showSuggestionAfterError = !!A, this
        }
        addCommand(A, Q) {
            if (!A._name) throw Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
            if (Q = Q || {}, Q.isDefault) this._defaultCommandName = A._name;
            if (Q.noHelp || Q.hidden) A._hidden = !0;
            return this._registerCommand(A), A.parent = this, A._checkForBrokenPassThrough(), this
        }
        createArgument(A, Q) {
            return new AI7(A, Q)
        }
        argument(A, Q, B, G) {
            let Z = this.createArgument(A, Q);
            if (typeof B === "function") Z.default(G).argParser(B);
            else Z.default(B);
            return this.addArgument(Z), this
        }
        arguments(A) {
            return A.trim().split(/ +/).forEach((Q) => {
                this.argument(Q)
            }), this
        }
        addArgument(A) {
            let Q = this.registeredArguments.slice(-1)[0];
            if (Q && Q.variadic) throw Error(`only the last argument can be variadic '${Q.name()}'`);
            if (A.required && A.defaultValue !== void 0 && A.parseArg === void 0) throw Error(`a default value for a required argument is never used: '${A.name()}'`);
            return this.registeredArguments.push(A), this
        }
        helpCommand(A, Q) {
            if (typeof A === "boolean") return this._addImplicitHelpCommand = A, this;
            A = A ?? "help [command]";
            let [, B, G] = A.match(/([^ ]+) *(.*)/), Z = Q ?? "display help for command", Y = this.createCommand(B);
            if (Y.helpOption(!1), G) Y.arguments(G);
            if (Z) Y.description(Z);
            return this._addImplicitHelpCommand = !0, this._helpCommand = Y, this
        }
        addHelpCommand(A, Q) {
            if (typeof A !== "object") return this.helpCommand(A, Q), this;
            return this._addImplicitHelpCommand = !0, this._helpCommand = A, this
        }
        _getHelpCommand() {
            if (this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"))) {
                if (this._helpCommand === void 0) this.helpCommand(void 0, void 0);
                return this._helpCommand
            }
            return null
        }
        hook(A, Q) {
            let B = ["preSubcommand", "preAction", "postAction"];
            if (!B.includes(A)) throw Error(`Unexpected value for event passed to hook : '${A}'.
Expecting one of '${B.join("', '")}'`);
            if (this._lifeCycleHooks[A]) this._lifeCycleHooks[A].push(Q);
            else this._lifeCycleHooks[A] = [Q];
            return this
        }
        exitOverride(A) {
            if (A) this._exitCallback = A;
            else this._exitCallback = (Q) => {
                if (Q.code !== "commander.executeSubCommandAsync") throw Q
            };
            return this
        }
        _exit(A, Q, B) {
            if (this._exitCallback) this._exitCallback(new dM0(A, Q, B));
            hI.exit(A)
        }
        action(A) {
            let Q = (B) => {
                let G = this.registeredArguments.length,
                    Z = B.slice(0, G);
                if (this._storeOptionsAsProperties) Z[G] = this;
                else Z[G] = this.opts();
                return Z.push(this), A.apply(this, Z)
            };
            return this._actionHandler = Q, this
        }
        createOption(A, Q) {
            return new nK9(A, Q)
        }
        _callParseArg(A, Q, B, G) {
            try {
                return A.parseArg(Q, B)
            } catch (Z) {
                if (Z.code === "commander.invalidArgument") {
                    let Y = `${G} ${Z.message}`;
                    this.error(Y, {
                        exitCode: Z.exitCode,
                        code: Z.code
                    })
                }
                throw Z
            }
        }
        _registerOption(A) {
            let Q = A.short && this._findOption(A.short) || A.long && this._findOption(A.long);
            if (Q) {
                let B = A.long && this._findOption(A.long) ? A.long : A.short;
                throw Error(`Cannot add option '${A.flags}'${this._name&&` to command '${this._name}'`} due to conflicting flag '${B}'
-  already used by option '${Q.flags}'`)
            }
            this.options.push(A)
        }
        _registerCommand(A) {
            let Q = (G) => {
                    return [G.name()].concat(G.aliases())
                },
                B = Q(A).find((G) => this._findCommand(G));
            if (B) {
                let G = Q(this._findCommand(B)).join("|"),
                    Z = Q(A).join("|");
                throw Error(`cannot add command '${Z}' as already have command '${G}'`)
            }
            this.commands.push(A)
        }
        addOption(A) {
            this._registerOption(A);
            let Q = A.name(),
                B = A.attributeName();
            if (A.negate) {
                let Z = A.long.replace(/^--no-/, "--");
                if (!this._findOption(Z)) this.setOptionValueWithSource(B, A.defaultValue === void 0 ? !0 : A.defaultValue, "default")
            } else if (A.defaultValue !== void 0) this.setOptionValueWithSource(B, A.defaultValue, "default");
            let G = (Z, Y, J) => {
                if (Z == null && A.presetArg !== void 0) Z = A.presetArg;
                let X = this.getOptionValue(B);
                if (Z !== null && A.parseArg) Z = this._callParseArg(A, Z, X, Y);
                else if (Z !== null && A.variadic) Z = A._concatValue(Z, X);
                if (Z == null)
                    if (A.negate) Z = !1;
                    else if (A.isBoolean() || A.optional) Z = !0;
                else Z = "";
                this.setOptionValueWithSource(B, Z, J)
            };
            if (this.on("option:" + Q, (Z) => {
                    let Y = `error: option '${A.flags}' argument '${Z}' is invalid.`;
                    G(Z, Y, "cli")
                }), A.envVar) this.on("optionEnv:" + Q, (Z) => {
                let Y = `error: option '${A.flags}' value '${Z}' from env '${A.envVar}' is invalid.`;
                G(Z, Y, "env")
            });
            return this
        }
        _optionEx(A, Q, B, G, Z) {
            if (typeof Q === "object" && Q instanceof nK9) throw Error("To add an Option object use addOption() instead of option() or requiredOption()");
            let Y = this.createOption(Q, B);
            if (Y.makeOptionMandatory(!!A.mandatory), typeof G === "function") Y.default(Z).argParser(G);
            else if (G instanceof RegExp) {
                let J = G;
                G = (X, I) => {
                    let W = J.exec(X);
                    return W ? W[0] : I
                }, Y.default(Z).argParser(G)
            } else Y.default(G);
            return this.addOption(Y)
        }
        option(A, Q, B, G) {
            return this._optionEx({}, A, Q, B, G)
        }
        requiredOption(A, Q, B, G) {
            return this._optionEx({
                mandatory: !0
            }, A, Q, B, G)
        }
        combineFlagAndOptionalValue(A = !0) {
            return this._combineFlagAndOptionalValue = !!A, this
        }
        allowUnknownOption(A = !0) {
            return this._allowUnknownOption = !!A, this
        }
        allowExcessArguments(A = !0) {
            return this._allowExcessArguments = !!A, this
        }
        enablePositionalOptions(A = !0) {
            return this._enablePositionalOptions = !!A, this
        }
        passThroughOptions(A = !0) {
            return this._passThroughOptions = !!A, this._checkForBrokenPassThrough(), this
        }
        _checkForBrokenPassThrough() {
            if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) throw Error(`passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`)
        }
        storeOptionsAsProperties(A = !0) {
            if (this.options.length) throw Error("call .storeOptionsAsProperties() before adding options");
            if (Object.keys(this._optionValues).length) throw Error("call .storeOptionsAsProperties() before setting option values");
            return this._storeOptionsAsProperties = !!A, this
        }
        getOptionValue(A) {
            if (this._storeOptionsAsProperties) return this[A];
            return this._optionValues[A]
        }
        setOptionValue(A, Q) {
            return this.setOptionValueWithSource(A, Q, void 0)
        }
        setOptionValueWithSource(A, Q, B) {
            if (this._storeOptionsAsProperties) this[A] = Q;
            else this._optionValues[A] = Q;
            return this._optionValueSources[A] = B, this
        }
        getOptionValueSource(A) {
            return this._optionValueSources[A]
        }
        getOptionValueSourceWithGlobals(A) {
            let Q;
            return this._getCommandAndAncestors().forEach((B) => {
                if (B.getOptionValueSource(A) !== void 0) Q = B.getOptionValueSource(A)
            }), Q
        }
        _prepareUserArgs(A, Q) {
            if (A !== void 0 && !Array.isArray(A)) throw Error("first parameter to parse must be array or undefined");
            if (Q = Q || {}, A === void 0 && Q.from === void 0) {
                if (hI.versions?.electron) Q.from = "electron";
                let G = hI.execArgv ?? [];
                if (G.includes("-e") || G.includes("--eval") || G.includes("-p") || G.includes("--print")) Q.from = "eval"
            }
            if (A === void 0) A = hI.argv;
            this.rawArgs = A.slice();
            let B;
            switch (Q.from) {
                case void 0:
                case "node":
                    this._scriptPath = A[1], B = A.slice(2);
                    break;
                case "electron":
                    if (hI.defaultApp) this._scriptPath = A[1], B = A.slice(2);
                    else B = A.slice(1);
                    break;
                case "user":
                    B = A.slice(0);
                    break;
                case "eval":
                    B = A.slice(1);
                    break;
                default:
                    throw Error(`unexpected parse option { from: '${Q.from}' }`)
            }
            if (!this._name && this._scriptPath) this.nameFromFilename(this._scriptPath);
            return this._name = this._name || "program", B
        }
        parse(A, Q) {
            let B = this._prepareUserArgs(A, Q);
            return this._parseCommand([], B), this
        }
        async parseAsync(A, Q) {
            let B = this._prepareUserArgs(A, Q);
            return await this._parseCommand([], B), this
        }
        _executeSubCommand(A, Q) {
            Q = Q.slice();
            let B = !1,
                G = [".js", ".ts", ".tsx", ".mjs", ".cjs"];

            function Z(W, K) {
                let V = Zp.resolve(W, K);
                if (mM0.existsSync(V)) return V;
                if (G.includes(Zp.extname(K))) return;
                let H = G.find((D) => mM0.existsSync(`${V}${D}`));
                if (H) return `${V}${H}`;
                return
            }
            this._checkForMissingMandatoryOptions(), this._checkForConflictingOptions();
            let Y = A._executableFile || `${this._name}-${A._name}`,
                J = this._executableDir || "";
            if (this._scriptPath) {
                let W;
                try {
                    W = mM0.realpathSync(this._scriptPath)
                } catch (K) {
                    W = this._scriptPath
                }
                J = Zp.resolve(Zp.dirname(W), J)
            }
            if (J) {
                let W = Z(J, Y);
                if (!W && !A._executableFile && this._scriptPath) {
                    let K = Zp.basename(this._scriptPath, Zp.extname(this._scriptPath));
                    if (K !== this._name) W = Z(J, `${K}-${A._name}`)
                }
                Y = W || Y
            }
            B = G.includes(Zp.extname(Y));
            let X;
            if (hI.platform !== "win32")
                if (B) Q.unshift(Y), Q = oK9(hI.execArgv).concat(Q), X = uM0.spawn(hI.argv[0], Q, {
                    stdio: "inherit"
                });
                else X = uM0.spawn(Y, Q, {
                    stdio: "inherit"
                });
            else Q.unshift(Y), Q = oK9(hI.execArgv).concat(Q), X = uM0.spawn(hI.execPath, Q, {
                stdio: "inherit"
            });
            if (!X.killed)["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"].forEach((K) => {
                hI.on(K, () => {
                    if (X.killed === !1 && X.exitCode === null) X.kill(K)
                })
            });
            let I = this._exitCallback;
            X.on("close", (W) => {
                if (W = W ?? 1, !I) hI.exit(W);
                else I(new dM0(W, "commander.executeSubCommandAsync", "(close)"))
            }), X.on("error", (W) => {
                if (W.code === "ENOENT") {
                    let K = J ? `searched for local subcommand relative to directory '${J}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory",
                        V = `'${Y}' does not exist
 - if '${A._name}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${K}`;
                    throw Error(V)
                } else if (W.code === "EACCES") throw Error(`'${Y}' not executable`);
                if (!I) hI.exit(1);
                else {
                    let K = new dM0(1, "commander.executeSubCommandAsync", "(error)");
                    K.nestedError = W, I(K)
                }
            }), this.runningCommand = X
        }
        _dispatchSubcommand(A, Q, B) {
            let G = this._findCommand(A);
            if (!G) this.help({
                error: !0
            });
            let Z;
            return Z = this._chainOrCallSubCommandHook(Z, G, "preSubcommand"), Z = this._chainOrCall(Z, () => {
                if (G._executableHandler) this._executeSubCommand(G, Q.concat(B));
                else return G._parseCommand(Q, B)
            }), Z
        }
        _dispatchHelpCommand(A) {
            if (!A) this.help();
            let Q = this._findCommand(A);
            if (Q && !Q._executableHandler) Q.help();
            return this._dispatchSubcommand(A, [], [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"])
        }
        _checkNumberOfArguments() {
            if (this.registeredArguments.forEach((A, Q) => {
                    if (A.required && this.args[Q] == null) this.missingArgument(A.name())
                }), this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) return;
            if (this.args.length > this.registeredArguments.length) this._excessArguments(this.args)
        }
        _processArguments() {
            let A = (B, G, Z) => {
                let Y = G;
                if (G !== null && B.parseArg) {
                    let J = `error: command-argument value '${G}' is invalid for argument '${B.name()}'.`;
                    Y = this._callParseArg(B, G, Z, J)
                }
                return Y
            };
            this._checkNumberOfArguments();
            let Q = [];
            this.registeredArguments.forEach((B, G) => {
                let Z = B.defaultValue;
                if (B.variadic) {
                    if (G < this.args.length) {
                        if (Z = this.args.slice(G), B.parseArg) Z = Z.reduce((Y, J) => {
                            return A(B, J, Y)
                        }, B.defaultValue)
                    } else if (Z === void 0) Z = []
                } else if (G < this.args.length) {
                    if (Z = this.args[G], B.parseArg) Z = A(B, Z, B.defaultValue)
                }
                Q[G] = Z
            }), this.processedArgs = Q
        }
        _chainOrCall(A, Q) {
            if (A && A.then && typeof A.then === "function") return A.then(() => Q());
            return Q()
        }
        _chainOrCallHooks(A, Q) {
            let B = A,
                G = [];
            if (this._getCommandAndAncestors().reverse().filter((Z) => Z._lifeCycleHooks[Q] !== void 0).forEach((Z) => {
                    Z._lifeCycleHooks[Q].forEach((Y) => {
                        G.push({
                            hookedCommand: Z,
                            callback: Y
                        })
                    })
                }), Q === "postAction") G.reverse();
            return G.forEach((Z) => {
                B = this._chainOrCall(B, () => {
                    return Z.callback(Z.hookedCommand, this)
                })
            }), B
        }
        _chainOrCallSubCommandHook(A, Q, B) {
            let G = A;
            if (this._lifeCycleHooks[B] !== void 0) this._lifeCycleHooks[B].forEach((Z) => {
                G = this._chainOrCall(G, () => {
                    return Z(this, Q)
                })
            });
            return G
        }
        _parseCommand(A, Q) {
            let B = this.parseOptions(Q);
            if (this._parseOptionsEnv(), this._parseOptionsImplied(), A = A.concat(B.operands), Q = B.unknown, this.args = A.concat(Q), A && this._findCommand(A[0])) return this._dispatchSubcommand(A[0], A.slice(1), Q);
            if (this._getHelpCommand() && A[0] === this._getHelpCommand().name()) return this._dispatchHelpCommand(A[1]);
            if (this._defaultCommandName) return this._outputHelpIfRequested(Q), this._dispatchSubcommand(this._defaultCommandName, A, Q);
            if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) this.help({
                error: !0
            });
            this._outputHelpIfRequested(B.unknown), this._checkForMissingMandatoryOptions(), this._checkForConflictingOptions();
            let G = () => {
                    if (B.unknown.length > 0) this.unknownOption(B.unknown[0])
                },
                Z = `command:${this.name()}`;
            if (this._actionHandler) {
                G(), this._processArguments();
                let Y;
                if (Y = this._chainOrCallHooks(Y, "preAction"), Y = this._chainOrCall(Y, () => this._actionHandler(this.processedArgs)), this.parent) Y = this._chainOrCall(Y, () => {
                    this.parent.emit(Z, A, Q)
                });
                return Y = this._chainOrCallHooks(Y, "postAction"), Y
            }
            if (this.parent && this.parent.listenerCount(Z)) G(), this._processArguments(), this.parent.emit(Z, A, Q);
            else if (A.length) {
                if (this._findCommand("*")) return this._dispatchSubcommand("*", A, Q);
                if (this.listenerCount("command:*")) this.emit("command:*", A, Q);
                else if (this.commands.length) this.unknownCommand();
                else G(), this._processArguments()
            } else if (this.commands.length) G(), this.help({
                error: !0
            });
            else G(), this._processArguments()
        }
        _findCommand(A) {
            if (!A) return;
            return this.commands.find((Q) => Q._name === A || Q._aliases.includes(A))
        }
        _findOption(A) {
            return this.options.find((Q) => Q.is(A))
        }
        _checkForMissingMandatoryOptions() {
            this._getCommandAndAncestors().forEach((A) => {
                A.options.forEach((Q) => {
                    if (Q.mandatory && A.getOptionValue(Q.attributeName()) === void 0) A.missingMandatoryOptionValue(Q)
                })
            })
        }
        _checkForConflictingLocalOptions() {
            let A = this.options.filter((B) => {
                let G = B.attributeName();
                if (this.getOptionValue(G) === void 0) return !1;
                return this.getOptionValueSource(G) !== "default"
            });
            A.filter((B) => B.conflictsWith.length > 0).forEach((B) => {
                let G = A.find((Z) => B.conflictsWith.includes(Z.attributeName()));
                if (G) this._conflictingOption(B, G)
            })
        }
        _checkForConflictingOptions() {
            this._getCommandAndAncestors().forEach((A) => {
                A._checkForConflictingLocalOptions()
            })
        }
        parseOptions(A) {
            let Q = [],
                B = [],
                G = Q,
                Z = A.slice();

            function Y(X) {
                return X.length > 1 && X[0] === "-"
            }
            let J = null;
            while (Z.length) {
                let X = Z.shift();
                if (X === "--") {
                    if (G === B) G.push(X);
                    G.push(...Z);
                    break
                }
                if (J && !Y(X)) {
                    this.emit(`option:${J.name()}`, X);
                    continue
                }
                if (J = null, Y(X)) {
                    let I = this._findOption(X);
                    if (I) {
                        if (I.required) {
                            let W = Z.shift();
                            if (W === void 0) this.optionMissingArgument(I);
                            this.emit(`option:${I.name()}`, W)
                        } else if (I.optional) {
                            let W = null;
                            if (Z.length > 0 && !Y(Z[0])) W = Z.shift();
                            this.emit(`option:${I.name()}`, W)
                        } else this.emit(`option:${I.name()}`);
                        J = I.variadic ? I : null;
                        continue
                    }
                }
                if (X.length > 2 && X[0] === "-" && X[1] !== "-") {
                    let I = this._findOption(`-${X[1]}`);
                    if (I) {
                        if (I.required || I.optional && this._combineFlagAndOptionalValue) this.emit(`option:${I.name()}`, X.slice(2));
                        else this.emit(`option:${I.name()}`), Z.unshift(`-${X.slice(2)}`);
                        continue
                    }
                }
                if (/^--[^=]+=/.test(X)) {
                    let I = X.indexOf("="),
                        W = this._findOption(X.slice(0, I));
                    if (W && (W.required || W.optional)) {
                        this.emit(`option:${W.name()}`, X.slice(I + 1));
                        continue
                    }
                }
                if (Y(X)) G = B;
                if ((this._enablePositionalOptions || this._passThroughOptions) && Q.length === 0 && B.length === 0) {
                    if (this._findCommand(X)) {
                        if (Q.push(X), Z.length > 0) B.push(...Z);
                        break
                    } else if (this._getHelpCommand() && X === this._getHelpCommand().name()) {
                        if (Q.push(X), Z.length > 0) Q.push(...Z);
                        break
                    } else if (this._defaultCommandName) {
                        if (B.push(X), Z.length > 0) B.push(...Z);
                        break
                    }
                }
                if (this._passThroughOptions) {
                    if (G.push(X), Z.length > 0) G.push(...Z);
                    break
                }
                G.push(X)
            }
            return {
                operands: Q,
                unknown: B
            }
        }
        opts() {
            if (this._storeOptionsAsProperties) {
                let A = {},
                    Q = this.options.length;
                for (let B = 0; B < Q; B++) {
                    let G = this.options[B].attributeName();
                    A[G] = G === this._versionOptionName ? this._version : this[G]
                }
                return A
            }
            return this._optionValues
        }
        optsWithGlobals() {
            return this._getCommandAndAncestors().reduce((A, Q) => Object.assign(A, Q.opts()), {})
        }
        error(A, Q) {
            if (this._outputConfiguration.outputError(`${A}
`, this._outputConfiguration.writeErr), typeof this._showHelpAfterError === "string") this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
            else if (this._showHelpAfterError) this._outputConfiguration.writeErr(`
`), this.outputHelp({
                error: !0
            });
            let B = Q || {},
                G = B.exitCode || 1,
                Z = B.code || "commander.error";
            this._exit(G, Z, A)
        }
        _parseOptionsEnv() {
            this.options.forEach((A) => {
                if (A.envVar && A.envVar in hI.env) {
                    let Q = A.attributeName();
                    if (this.getOptionValue(Q) === void 0 || ["default", "config", "env"].includes(this.getOptionValueSource(Q)))
                        if (A.required || A.optional) this.emit(`optionEnv:${A.name()}`, hI.env[A.envVar]);
                        else this.emit(`optionEnv:${A.name()}`)
                }
            })
        }
        _parseOptionsImplied() {
            let A = new GI7(this.options),
                Q = (B) => {
                    return this.getOptionValue(B) !== void 0 && !["default", "implied"].includes(this.getOptionValueSource(B))
                };
            this.options.filter((B) => B.implied !== void 0 && Q(B.attributeName()) && A.valueFromOption(this.getOptionValue(B.attributeName()), B)).forEach((B) => {
                Object.keys(B.implied).filter((G) => !Q(G)).forEach((G) => {
                    this.setOptionValueWithSource(G, B.implied[G], "implied")
                })
            })
        }
        missingArgument(A) {
            let Q = `error: missing required argument '${A}'`;
            this.error(Q, {
                code: "commander.missingArgument"
            })
        }
        optionMissingArgument(A) {
            let Q = `error: option '${A.flags}' argument missing`;
            this.error(Q, {
                code: "commander.optionMissingArgument"
            })
        }
        missingMandatoryOptionValue(A) {
            let Q = `error: required option '${A.flags}' not specified`;
            this.error(Q, {
                code: "commander.missingMandatoryOptionValue"
            })
        }
        _conflictingOption(A, Q) {
            let B = (Y) => {
                    let J = Y.attributeName(),
                        X = this.getOptionValue(J),
                        I = this.options.find((K) => K.negate && J === K.attributeName()),
                        W = this.options.find((K) => !K.negate && J === K.attributeName());
                    if (I && (I.presetArg === void 0 && X === !1 || I.presetArg !== void 0 && X === I.presetArg)) return I;
                    return W || Y
                },
                G = (Y) => {
                    let J = B(Y),
                        X = J.attributeName();
                    if (this.getOptionValueSource(X) === "env") return `environment variable '${J.envVar}'`;
                    return `option '${J.flags}'`
                },
                Z = `error: ${G(A)} cannot be used with ${G(Q)}`;
            this.error(Z, {
                code: "commander.conflictingOption"
            })
        }
        unknownOption(A) {
            if (this._allowUnknownOption) return;
            let Q = "";
            if (A.startsWith("--") && this._showSuggestionAfterError) {
                let G = [],
                    Z = this;
                do {
                    let Y = Z.createHelp().visibleOptions(Z).filter((J) => J.long).map((J) => J.long);
                    G = G.concat(Y), Z = Z.parent
                } while (Z && !Z._enablePositionalOptions);
                Q = aK9(A, G)
            }
            let B = `error: unknown option '${A}'${Q}`;
            this.error(B, {
                code: "commander.unknownOption"
            })
        }
        _excessArguments(A) {
            if (this._allowExcessArguments) return;
            let Q = this.registeredArguments.length,
                B = Q === 1 ? "" : "s",
                Z = `error: too many arguments${this.parent?` for '${this.name()}'`:""}. Expected ${Q} argument${B} but got ${A.length}.`;
            this.error(Z, {
                code: "commander.excessArguments"
            })
        }
        unknownCommand() {
            let A = this.args[0],
                Q = "";
            if (this._showSuggestionAfterError) {
                let G = [];
                this.createHelp().visibleCommands(this).forEach((Z) => {
                    if (G.push(Z.name()), Z.alias()) G.push(Z.alias())
                }), Q = aK9(A, G)
            }
            let B = `error: unknown command '${A}'${Q}`;
            this.error(B, {
                code: "commander.unknownCommand"
            })
        }
        version(A, Q, B) {
            if (A === void 0) return this._version;
            this._version = A, Q = Q || "-V, --version", B = B || "output the version number";
            let G = this.createOption(Q, B);
            return this._versionOptionName = G.attributeName(), this._registerOption(G), this.on("option:" + G.name(), () => {
                this._outputConfiguration.writeOut(`${A}
`), this._exit(0, "commander.version", A)
            }), this
        }
        description(A, Q) {
            if (A === void 0 && Q === void 0) return this._description;
            if (this._description = A, Q) this._argsDescription = Q;
            return this
        }
        summary(A) {
            if (A === void 0) return this._summary;
            return this._summary = A, this
        }
        alias(A) {
            if (A === void 0) return this._aliases[0];
            let Q = this;
            if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) Q = this.commands[this.commands.length - 1];
            if (A === Q._name) throw Error("Command alias can't be the same as its name");
            let B = this.parent?._findCommand(A);
            if (B) {
                let G = [B.name()].concat(B.aliases()).join("|");
                throw Error(`cannot add alias '${A}' to command '${this.name()}' as already have command '${G}'`)
            }
            return Q._aliases.push(A), this
        }
        aliases(A) {
            if (A === void 0) return this._aliases;
            return A.forEach((Q) => this.alias(Q)), this
        }
        usage(A) {
            if (A === void 0) {
                if (this._usage) return this._usage;
                let Q = this.registeredArguments.map((B) => {
                    return QI7(B)
                });
                return [].concat(this.options.length || this._helpOption !== null ? "[options]" : [], this.commands.length ? "[command]" : [], this.registeredArguments.length ? Q : []).join(" ")
            }
            return this._usage = A, this
        }
        name(A) {
            if (A === void 0) return this._name;
            return this._name = A, this
        }
        nameFromFilename(A) {
            return this._name = Zp.basename(A, Zp.extname(A)), this
        }
        executableDir(A) {
            if (A === void 0) return this._executableDir;
            return this._executableDir = A, this
        }
        helpInformation(A) {
            let Q = this.createHelp();
            if (Q.helpWidth === void 0) Q.helpWidth = A && A.error ? this._outputConfiguration.getErrHelpWidth() : this._outputConfiguration.getOutHelpWidth();
            return Q.formatHelp(this, Q)
        }
        _getHelpContext(A) {
            A = A || {};
            let Q = {
                    error: !!A.error
                },
                B;
            if (Q.error) B = (G) => this._outputConfiguration.writeErr(G);
            else B = (G) => this._outputConfiguration.writeOut(G);
            return Q.write = A.write || B, Q.command = this, Q
        }
        outputHelp(A) {
            let Q;
            if (typeof A === "function") Q = A, A = void 0;
            let B = this._getHelpContext(A);
            this._getCommandAndAncestors().reverse().forEach((Z) => Z.emit("beforeAllHelp", B)), this.emit("beforeHelp", B);
            let G = this.helpInformation(B);
            if (Q) {
                if (G = Q(G), typeof G !== "string" && !Buffer.isBuffer(G)) throw Error("outputHelp callback must return a string or a Buffer")
            }
            if (B.write(G), this._getHelpOption()?.long) this.emit(this._getHelpOption().long);
            this.emit("afterHelp", B), this._getCommandAndAncestors().forEach((Z) => Z.emit("afterAllHelp", B))
        }
        helpOption(A, Q) {
            if (typeof A === "boolean") {
                if (A) this._helpOption = this._helpOption ?? void 0;
                else this._helpOption = null;
                return this
            }
            return A = A ?? "-h, --help", Q = Q ?? "display help for command", this._helpOption = this.createOption(A, Q), this
        }
        _getHelpOption() {
            if (this._helpOption === void 0) this.helpOption(void 0, void 0);
            return this._helpOption
        }
        addHelpOption(A) {
            return this._helpOption = A, this
        }
        help(A) {
            this.outputHelp(A);
            let Q = hI.exitCode || 0;
            if (Q === 0 && A && typeof A !== "function" && A.error) Q = 1;
            this._exit(Q, "commander.help", "(outputHelp)")
        }
        addHelpText(A, Q) {
            let B = ["beforeAll", "before", "after", "afterAll"];
            if (!B.includes(A)) throw Error(`Unexpected value for position to addHelpText.
Expecting one of '${B.join("', '")}'`);
            let G = `${A}Help`;
            return this.on(G, (Z) => {
                let Y;
                if (typeof Q === "function") Y = Q({
                    error: Z.error,
                    command: Z.command
                });
                else Y = Q;
                if (Y) Z.write(`${Y}
`)
            }), this
        }
        _outputHelpIfRequested(A) {
            let Q = this._getHelpOption();
            if (Q && A.find((G) => Q.is(G))) this.outputHelp(), this._exit(0, "commander.helpDisplayed", "(outputHelp)")
        }
    }

    function oK9(A) {
        return A.map((Q) => {
            if (!Q.startsWith("--inspect")) return Q;
            let B, G = "127.0.0.1",
                Z = "9229",
                Y;
            if ((Y = Q.match(/^(--inspect(-brk)?)$/)) !== null) B = Y[1];
            else if ((Y = Q.match(/^(--inspect(-brk|-port)?)=([^:]+)$/)) !== null)
                if (B = Y[1], /^\d+$/.test(Y[3])) Z = Y[3];
                else G = Y[3];
            else if ((Y = Q.match(/^(--inspect(-brk|-port)?)=([^:]+):(\d+)$/)) !== null) B = Y[1], G = Y[3], Z = Y[4];
            if (B && Z !== "0") return `${B}=${G}:${parseInt(Z)+1}`;
            return Q
        })
    }
    ZI7.Command = pM0
});
