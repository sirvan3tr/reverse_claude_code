var UHA = O(() => {
    o2();
    U11();
    i9();
    rI();
    K2();
    NY();
    HQ();
    bw();
    PP2();
    ry5 = m.strictObject({
        notebook_path: m.string().describe("The absolute path to the Jupyter notebook file to edit (must be absolute, not relative)"),
        cell_id: m.string().optional().describe("The ID of the cell to edit. When inserting a new cell, the new cell will be inserted after the cell with this ID, or at the beginning if not specified."),
        new_source: m.string().describe("The new source for the cell"),
        cell_type: m.enum(["code", "markdown"]).optional().describe("The type of the cell (code or markdown). If not specified, it defaults to the current cell type. If using edit_mode=insert, this is required."),
        edit_mode: m.enum(["replace", "insert", "delete"]).optional().describe("The type of edit to make (replace, insert, delete). Defaults to replace.")
    }), sy5 = m.object({
        new_source: m.string().describe("The new source code that was written to the cell"),
        cell_id: m.string().optional().describe("The ID of the cell that was edited"),
        cell_type: m.enum(["code", "markdown"]).describe("The type of the cell"),
        language: m.string().describe("The programming language of the notebook"),
        edit_mode: m.string().describe("The edit mode that was used"),
        error: m.string().optional().describe("Error message if the operation failed")
    }), Wb = {
        name: lM,
        async description() {
            return wP2
        },
        async prompt() {
            return qP2
        },
        userFacingName() {
            return "Edit Notebook"
        },
        getToolUseSummary: OP2,
        isEnabled() {
            return !0
        },
        inputSchema: ry5,
        outputSchema: sy5,
        isConcurrencySafe() {
            return !1
        },
        isReadOnly() {
            return !1
        },
        getPath(A) {
            return A.notebook_path
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return S2A(Wb, A, B.toolPermissionContext)
        },
        mapToolResultToToolResultBlockParam({
            cell_id: A,
            edit_mode: Q,
            new_source: B,
            error: G
        }, Z) {
            if (G) return {
                tool_use_id: Z,
                type: "tool_result",
                content: G,
                is_error: !0
            };
            switch (Q) {
                case "replace":
                    return {
                        tool_use_id: Z, type: "tool_result", content: `Updated cell ${A} with ${B}`
                    };
                case "insert":
                    return {
                        tool_use_id: Z, type: "tool_result", content: `Inserted cell ${A} with ${B}`
                    };
                case "delete":
                    return {
                        tool_use_id: Z, type: "tool_result", content: `Deleted cell ${A}`
                    };
                default:
                    return {
                        tool_use_id: Z, type: "tool_result", content: "Unknown edit mode"
                    }
            }
        },
        renderToolUseMessage: MP2,
        renderToolUseRejectedMessage: RP2,
        renderToolUseErrorMessage: _P2,
        renderToolUseProgressMessage: jP2,
        renderToolResultMessage: TP2,
        async validateInput({
            notebook_path: A,
            cell_type: Q,
            cell_id: B,
            edit_mode: G = "replace"
        }) {
            let Z = SP2(A) ? A : xP2(t1(), A),
                Y = jA();
            if (!Y.existsSync(Z)) return {
                result: !1,
                message: "Notebook file does not exist.",
                errorCode: 1
            };
            if (oy5(Z) !== ".ipynb") return {
                result: !1,
                message: "File must be a Jupyter notebook (.ipynb file). For editing other file types, use the FileEdit tool.",
                errorCode: 2
            };
            if (G !== "replace" && G !== "insert" && G !== "delete") return {
                result: !1,
                message: "Edit mode must be replace, insert, or delete.",
                errorCode: 4
            };
            if (G === "insert" && !Q) return {
                result: !1,
                message: "Cell type is required when using edit_mode=insert.",
                errorCode: 5
            };
            let J = wE(Z),
                X = Y.readFileSync(Z, {
                    encoding: J
                }),
                I = R5(X);
            if (!I) return {
                result: !1,
                message: "Notebook is not valid JSON.",
                errorCode: 6
            };
            if (!B) {
                if (G !== "insert") return {
                    result: !1,
                    message: "Cell ID must be specified when not inserting a new cell.",
                    errorCode: 7
                }
            } else if (I.cells.findIndex((K) => K.id === B) === -1) {
                let K = AOA(B);
                if (K !== void 0) {
                    if (!I.cells[K]) return {
                        result: !1,
                        message: `Cell with index ${K} does not exist in notebook.`,
                        errorCode: 7
                    }
                } else return {
                    result: !1,
                    message: `Cell with ID "${B}" not found in notebook.`,
                    errorCode: 8
                }
            }
            return {
                result: !0
            }
        },
        async call({
            notebook_path: A,
            new_source: Q,
            cell_id: B,
            cell_type: G,
            edit_mode: Z
        }, {
            updateFileHistoryState: Y
        }, J, X) {
            let I = SP2(A) ? A : xP2(t1(), A);
            if (oG()) await CKA(Y, I, X.uuid);
            try {
                let W = wE(I),
                    K = jA().readFileSync(I, {
                        encoding: W
                    }),
                    V = JSON.parse(K),
                    H;
                if (!B) H = 0;
                else {
                    if (H = V.cells.findIndex((L) => L.id === B), H === -1) {
                        let L = AOA(B);
                        if (L !== void 0) H = L
                    }
                    if (Z === "insert") H += 1
                }
                let D = Z;
                if (D === "replace" && H === V.cells.length) {
                    if (D = "insert", !G) G = "code"
                }
                let F = V.metadata.language_info?.name ?? "python",
                    E = void 0;
                if (V.nbformat > 4 || V.nbformat === 4 && V.nbformat_minor >= 5) {
                    if (D === "insert") E = Math.random().toString(36).substring(2, 15);
                    else if (B !== null) E = B
                }
                if (D === "delete") V.cells.splice(H, 1);
                else if (D === "insert") {
                    let L;
                    if (G === "markdown") L = {
                        cell_type: "markdown",
                        id: E,
                        source: Q,
                        metadata: {}
                    };
                    else L = {
                        cell_type: "code",
                        id: E,
                        source: Q,
                        metadata: {},
                        execution_count: null,
                        outputs: []
                    };
                    V.cells.splice(H, 0, L)
                } else {
                    let L = V.cells[H];
                    if (L.source = Q, L.cell_type === "code") L.execution_count = null, L.outputs = [];
                    if (G && G !== L.cell_type) L.cell_type = G
                }
                let z = x2A(I);
                return SKA(I, JSON.stringify(V, null, 1), W, z), {
                    data: {
                        new_source: Q,
                        cell_type: G ?? "code",
                        language: F,
                        edit_mode: D ?? "replace",
                        cell_id: E || void 0,
                        error: ""
                    }
                }
            } catch (W) {
                if (W instanceof Error) return {
                    data: {
                        new_source: Q,
                        cell_type: G ?? "code",
                        language: "python",
                        edit_mode: "replace",
                        error: W.message,
                        cell_id: B
                    }
                };
                return {
                    data: {
                        new_source: Q,
                        cell_type: G ?? "code",
                        language: "python",
                        edit_mode: "replace",
                        error: "Unknown error occurred while editing notebook",
                        cell_id: B
                    }
                }
            }
        }
    }
});

