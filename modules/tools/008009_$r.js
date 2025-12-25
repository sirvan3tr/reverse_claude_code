var $r = O(() => {
    N0();
    F8();
    K91();
    i9();
    K2();
    o0();
    fu();
    NT2();
    d2A();
    NY();
    lY();
    HQ();
    q2A();
    Eo();
    vPA();
    c1();
    Q0();
    iZ0();
    VP2();
    bw();
    UP2();
    qz = {
        name: j3,
        strict: !0,
        async description() {
            return "A tool for editing files"
        },
        async prompt() {
            return qT2
        },
        userFacingName: HP2,
        getToolUseSummary: DP2,
        isEnabled() {
            return !0
        },
        inputSchema: a52,
        outputSchema: o52,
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
            return S2A(qz, A, B.toolPermissionContext)
        },
        renderToolUseMessage: FP2,
        renderToolUseProgressMessage: EP2,
        renderToolResultMessage: zP2,
        renderToolUseRejectedMessage: CP2,
        renderToolUseErrorMessage: $P2,
        async validateInput({
            file_path: A,
            old_string: Q,
            new_string: B,
            replace_all: G = !1
        }, Z) {
            if (Q === B) return {
                result: !1,
                behavior: "ask",
                message: "No changes to make: old_string and new_string are exactly the same.",
                errorCode: 1
            };
            let Y = gJ1(A) ? A : iy5(t1(), A),
                J = await Z.getAppState();
            if (wF(Y, J.toolPermissionContext, "edit", "deny") !== null) return {
                result: !1,
                behavior: "ask",
                message: "File is in a directory that is denied by your permission settings.",
                errorCode: 2
            };
            let I = jA();
            if (I.existsSync(Y) && Q === "") {
                if (I.readFileSync(Y, {
                        encoding: wE(Y)
                    }).replaceAll(`\r
`, `
`).trim() !== "") return {
                    result: !1,
                    behavior: "ask",
                    message: "Cannot create new file - file already exists.",
                    errorCode: 3
                };
                return {
                    result: !0
                }
            }
            if (!I.existsSync(Y) && Q === "") return {
                result: !0
            };
            if (!I.existsSync(Y)) {
                let F = F91(Y),
                    E = "File does not exist.",
                    z = t1(),
                    $ = nQ();
                if (z !== $) E += ` Current working directory: ${z}`;
                if (F) E += ` Did you mean ${F}?`;
                return {
                    result: !1,
                    behavior: "ask",
                    message: E,
                    errorCode: 4
                }
            }
            if (Y.endsWith(".ipynb")) return {
                result: !1,
                behavior: "ask",
                message: `File is a Jupyter Notebook. Use the ${lM} to edit this file.`,
                errorCode: 5
            };
            let W = Z.readFileState.get(Y);
            if (!W) return {
                result: !1,
                behavior: "ask",
                message: "File has not been read yet. Read it first before writing to it.",
                meta: {
                    isFilePathAbsolute: String(gJ1(A))
                },
                errorCode: 6
            };
            if (W) {
                if (Ew(Y) > W.timestamp) return {
                    result: !1,
                    behavior: "ask",
                    message: "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.",
                    errorCode: 7
                }
            }
            let K = I.readFileSync(Y, {
                    encoding: wE(Y)
                }).replaceAll(`\r
`, `
`),
                V = m2A(K, Q);
            if (!V) return {
                result: !1,
                behavior: "ask",
                message: `String to replace not found in file.
String: ${Q}`,
                meta: {
                    isFilePathAbsolute: String(gJ1(A))
                },
                errorCode: 8
            };
            let H = K.split(V).length - 1;
            if (H > 1 && !G) return {
                result: !1,
                behavior: "ask",
                message: `Found ${H} matches of the string to replace, but replace_all is false. To replace all occurrences, set replace_all to true. To replace only one occurrence, please provide more context to uniquely identify the instance.
String: ${Q}`,
                meta: {
                    isFilePathAbsolute: String(gJ1(A)),
                    actualOldString: V
                },
                errorCode: 9
            };
            let D = KP2(Y, K, () => {
                return G ? K.replaceAll(V, B) : K.replace(V, B)
            });
            if (D !== null) return D;
            return {
                result: !0,
                meta: {
                    actualOldString: V
                }
            }
        },
        inputsEquivalent(A, Q) {
            return oY2({
                file_path: A.file_path,
                edits: [{
                    old_string: A.old_string,
                    new_string: A.new_string,
                    replace_all: A.replace_all ?? !1
                }]
            }, {
                file_path: Q.file_path,
                edits: [{
                    old_string: Q.old_string,
                    new_string: Q.new_string,
                    replace_all: Q.replace_all ?? !1
                }]
            })
        },
        async call({
            file_path: A,
            old_string: Q,
            new_string: B,
            replace_all: G = !1
        }, {
            readFileState: Z,
            userModified: Y,
            updateFileHistoryState: J
        }, X, I) {
            let W = jA(),
                K = q4(A);
            await Om.beforeFileEdited(K);
            let V = W.existsSync(K) ? WF(K) : "";
            if (W.existsSync(K)) {
                let M = Ew(K),
                    R = Z.get(K);
                if (!R || M > R.timestamp) throw Error("File has been unexpectedly modified. Read it again before attempting to write it.")
            }
            if (oG()) await CKA(J, K, I.uuid);
            let H = m2A(V, Q) || Q,
                {
                    patch: D,
                    updatedFile: F
                } = GG1({
                    filePath: K,
                    fileContents: V,
                    oldString: H,
                    newString: B,
                    replaceAll: G
                }),
                E = ly5(K);
            W.mkdirSync(E);
            let z = W.existsSync(K) ? x2A(K) : "LF",
                $ = W.existsSync(K) ? wE(K) : "utf8";
            SKA(K, F, $, z);
            let L = _m();
            if (L) X71(`file://${K}`), L.changeFile(K, F).catch((M) => {
                k(`LSP: Failed to notify server of file change for ${K}: ${M.message}`), t(M)
            }), L.saveFile(K).catch((M) => {
                k(`LSP: Failed to notify server of file save for ${K}: ${M.message}`), t(M)
            });
            if (Z.set(K, {
                    content: F,
                    timestamp: Ew(K),
                    offset: void 0,
                    limit: void 0
                }), K.endsWith(`${ny5}CLAUDE.md`)) n("tengu_write_claudemd", {});
            return z_A(D), ev({
                operation: "edit",
                tool: "FileEditTool",
                filePath: K
            }), {
                data: {
                    filePath: A,
                    oldString: H,
                    newString: B,
                    originalFile: V,
                    structuredPatch: D,
                    userModified: Y ?? !1,
                    replaceAll: G
                }
            }
        },
        mapToolResultToToolResultBlockParam({
            filePath: A,
            originalFile: Q,
            oldString: B,
            newString: G,
            userModified: Z,
            replaceAll: Y
        }, J) {
            let X = Z ? ".  The user modified your proposed changes before accepting them. " : "";
            if (Y) return {
                tool_use_id: J,
                type: "tool_result",
                content: `The file ${A} has been updated${X}. All occurrences of '${B}' were successfully replaced with '${G}'.`
            };
            if (pG("tengu_file_edit_optimization", "enabled", !1)) return {
                tool_use_id: J,
                type: "tool_result",
                content: `The file ${A} has been updated successfully${X}.`
            };
            let {
                snippet: W,
                startLine: K
            } = iY2(Q || "", B, G);
            return {
                tool_use_id: J,
                type: "tool_result",
                content: `The file ${A} has been updated${X}. Here's the result of running \`cat -n\` on a snippet of the edited file:
${Wa({content:W,startLine:K})}`
            }
        }
    }
});
