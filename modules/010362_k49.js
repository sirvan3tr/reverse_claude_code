var k49 = O(() => {
    o2();
    K49();
    N49();
    Eo();
    lY();
    K2();
    HQ();
    NY();
    c1();
    Q0();
    x49();
    W27 = m.strictObject({
        operation: m.enum(["goToDefinition", "findReferences", "hover", "documentSymbol", "workspaceSymbol", "goToImplementation", "prepareCallHierarchy", "incomingCalls", "outgoingCalls"]).describe("The LSP operation to perform"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), K27 = m.object({
        operation: m.enum(["goToDefinition", "findReferences", "hover", "documentSymbol", "workspaceSymbol", "goToImplementation", "prepareCallHierarchy", "incomingCalls", "outgoingCalls"]).describe("The LSP operation that was performed"),
        result: m.string().describe("The formatted result of the LSP operation"),
        filePath: m.string().describe("The file path the operation was performed on"),
        resultCount: m.number().int().nonnegative().optional().describe("Number of results (definitions, references, symbols)"),
        fileCount: m.number().int().nonnegative().optional().describe("Number of files containing results")
    }), fq0 = {
        name: L49,
        isLsp: !0,
        async description() {
            return kq0
        },
        userFacingName: R49,
        isEnabled() {
            if (EKA().status === "failed") return !1;
            let Q = _m();
            if (Q) {
                let B = Q.getAllServers();
                if (B.size > 0) {
                    if (!Array.from(B.values()).some((Z) => Z.state !== "error")) return !1
                }
            }
            return !0
        },
        inputSchema: W27,
        outputSchema: K27,
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        getPath({
            filePath: A
        }) {
            return q4(A)
        },
        async validateInput(A) {
            let Q = W49.safeParse(A);
            if (!Q.success) return {
                result: !1,
                message: `Invalid input: ${Q.error.message}`,
                errorCode: 3
            };
            let B = jA(),
                G = q4(A.filePath);
            if (!B.existsSync(G)) return {
                result: !1,
                message: `File does not exist: ${A.filePath}`,
                errorCode: 1
            };
            try {
                if (!B.statSync(G).isFile()) return {
                    result: !1,
                    message: `Path is not a file: ${A.filePath}`,
                    errorCode: 2
                }
            } catch (Z) {
                let Y = Z instanceof Error ? Z : Error(String(Z));
                return t(Error(`Failed to access file stats for LSP operation on ${A.filePath}: ${Y.message}`)), {
                    result: !1,
                    message: `Cannot access file: ${A.filePath}. ${Y.message}`,
                    errorCode: 4
                }
            }
            return {
                result: !0
            }
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return Ia(fq0, A, B.toolPermissionContext)
        },
        async prompt() {
            return kq0
        },
        renderToolUseMessage: _49,
        renderToolUseRejectedMessage: j49,
        renderToolUseErrorMessage: T49,
        renderToolUseProgressMessage: P49,
        renderToolResultMessage: S49,
        async call(A, Q) {
            let B = q4(A.filePath),
                G = t1(),
                Z = _m();
            if (!Z) return t(Error("LSP server manager not initialized when tool was called")), {
                data: {
                    operation: A.operation,
                    result: "LSP server manager not initialized. This may indicate a startup issue.",
                    filePath: A.filePath
                }
            };
            let {
                method: Y,
                params: J
            } = V27(A, B);
            try {
                if (!Z.isFileOpen(B)) {
                    let H = await X27(B, "utf-8");
                    await Z.openFile(B, H)
                }
                let X = await Z.sendRequest(B, Y, J);
                if (X === void 0) return k(`No LSP server available for file type ${bq0.extname(B)} for operation ${A.operation} on file ${A.filePath}`), {
                    data: {
                        operation: A.operation,
                        result: `No LSP server available for file type: ${bq0.extname(B)}`,
                        filePath: A.filePath
                    }
                };
                if (A.operation === "incomingCalls" || A.operation === "outgoingCalls") {
                    let H = X;
                    if (!H || H.length === 0) return {
                        data: {
                            operation: A.operation,
                            result: "No call hierarchy item found at this position",
                            filePath: A.filePath,
                            resultCount: 0,
                            fileCount: 0
                        }
                    };
                    let D = A.operation === "incomingCalls" ? "callHierarchy/incomingCalls" : "callHierarchy/outgoingCalls";
                    if (X = await Z.sendRequest(B, D, {
                            item: H[0]
                        }), X === void 0) k(`LSP server returned undefined for ${D} on ${A.filePath}`)
                }
                let {
                    formatted: I,
                    resultCount: W,
                    fileCount: K
                } = D27(A.operation, X, G);
                return {
                    data: {
                        operation: A.operation,
                        result: I,
                        filePath: A.filePath,
                        resultCount: W,
                        fileCount: K
                    }
                }
            } catch (X) {
                let W = (X instanceof Error ? X : Error(String(X))).message;
                return t(Error(`LSP tool request failed for ${A.operation} on ${A.filePath}: ${W}`)), {
                    data: {
                        operation: A.operation,
                        result: `Error performing ${A.operation}: ${W}`,
                        filePath: A.filePath
                    }
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: A.result
            }
        }
    }
});
