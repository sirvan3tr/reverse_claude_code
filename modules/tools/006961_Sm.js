var Sm = O(() => {
    o2();
    N0();
    K91();
    i9();
    UT();
    fu();
    NY();
    lY();
    HQ();
    q2A();
    Eo();
    vPA();
    c1();
    Q0();
    iZ0();
    bw();
    kZ2();
    AX5 = m.strictObject({
        file_path: m.string().describe("The absolute path to the file to write (must be absolute, not relative)"),
        content: m.string().describe("The content to write to the file")
    }), QX5 = m.object({
        type: m.enum(["create", "update"]).describe("Whether a new file was created or an existing file was updated"),
        filePath: m.string().describe("The path to the file that was written"),
        content: m.string().describe("The content that was written to the file"),
        structuredPatch: m.array(lZ0).describe("Diff patch showing the changes"),
        originalFile: m.string().nullable().describe("The original file content before the write (null for new files)")
    }), PV = {
        name: FI,
        strict: !0,
        input_examples: [{
            file_path: "/Users/username/project/src/newFile.ts",
            content: `export function hello() {
  console.log("Hello, World!");
}`
        }],
        async description() {
            return "Write a file to the local filesystem."
        },
        userFacingName: jZ2,
        getToolUseSummary: TZ2,
        async prompt() {
            return vzB
        },
        isEnabled() {
            return !0
        },
        renderToolUseMessage: PZ2,
        inputSchema: AX5,
        outputSchema: QX5,
        isConcurrencySafe() {
            return !1
        },
        isReadOnly() {
            return !1
        },
        getPath(A) {
            return A.file_path
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return S2A(PV, A, B.toolPermissionContext)
        },
        renderToolUseRejectedMessage: SZ2,
        renderToolUseErrorMessage: xZ2,
        renderToolUseProgressMessage: yZ2,
        renderToolResultMessage: vZ2,
        async validateInput({
            file_path: A
        }, Q) {
            let B = q4(A),
                G = await Q.getAppState();
            if (wF(B, G.toolPermissionContext, "edit", "deny") !== null) return {
                result: !1,
                message: "File is in a directory that is denied by your permission settings.",
                errorCode: 1
            };
            if (!jA().existsSync(B)) return {
                result: !0
            };
            let J = Q.readFileState.get(B);
            if (!J) return {
                result: !1,
                message: "File has not been read yet. Read it first before writing to it.",
                errorCode: 2
            };
            if (J) {
                if (Ew(B) > J.timestamp) return {
                    result: !1,
                    message: "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.",
                    errorCode: 3
                }
            }
            return {
                result: !0
            }
        },
        async call({
            file_path: A,
            content: Q
        }, {
            readFileState: B,
            updateFileHistoryState: G
        }, Z, Y) {
            let J = q4(A),
                X = sJ5(J),
                I = jA();
            await Om.beforeFileEdited(J);
            let W = I.existsSync(J);
            if (W) {
                let E = Ew(J),
                    z = B.get(J);
                if (!z || E > z.timestamp) throw Error("File has been unexpectedly modified. Read it again before attempting to write it.")
            }
            let K = W ? wE(J) : "utf-8",
                V = W ? I.readFileSync(J, {
                    encoding: K
                }) : null;
            if (oG()) await CKA(G, J, Y.uuid);
            let H = W ? x2A(J) : await fZ2();
            I.mkdirSync(X), SKA(J, Q, K, H);
            let D = _m();
            if (D) X71(`file://${J}`), D.changeFile(J, Q).catch((E) => {
                k(`LSP: Failed to notify server of file change for ${J}: ${E.message}`), t(E)
            }), D.saveFile(J).catch((E) => {
                k(`LSP: Failed to notify server of file save for ${J}: ${E.message}`), t(E)
            });
            if (B.set(J, {
                    content: Q,
                    timestamp: Ew(J),
                    offset: void 0,
                    limit: void 0
                }), J.endsWith(`${tJ5}CLAUDE.md`)) n("tengu_write_claudemd", {});
            if (V) {
                let E = oN({
                        filePath: A,
                        fileContents: V,
                        edits: [{
                            old_string: V,
                            new_string: Q,
                            replace_all: !1
                        }]
                    }),
                    z = {
                        type: "update",
                        filePath: A,
                        content: Q,
                        structuredPatch: E,
                        originalFile: V
                    };
                return z_A(E), ev({
                    operation: "write",
                    tool: "FileWriteTool",
                    filePath: J,
                    type: "update"
                }), {
                    data: z
                }
            }
            let F = {
                type: "create",
                filePath: A,
                content: Q,
                structuredPatch: [],
                originalFile: null
            };
            return z_A([], Q), ev({
                operation: "write",
                tool: "FileWriteTool",
                filePath: J,
                type: "create"
            }), {
                data: F
            }
        },
        mapToolResultToToolResultBlockParam({
            filePath: A,
            content: Q,
            type: B
        }, G) {
            switch (B) {
                case "create":
                    return {
                        tool_use_id: G, type: "tool_result", content: `File created successfully at: ${A}`
                    };
                case "update":
                    return {
                        tool_use_id: G, type: "tool_result", content: `The file ${A} has been updated. Here's the result of running \`cat -n\` on a snippet of the edited file:
${Wa({content:Q.split(/\r?\n/).length>bZ2?Q.split(/\r?\n/).slice(0,bZ2).join(`
`)+eJ5:Q,startLine:1})}`
                    }
            }
        }
    }
});

