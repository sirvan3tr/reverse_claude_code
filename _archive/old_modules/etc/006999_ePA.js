var ePA = O(() => {
    o2();
    K2();
    i9();
    NY();
    lY();
    HQ();
    tZ2();
    JX5 = m.strictObject({
        pattern: m.string().describe("The glob pattern to match files against"),
        path: m.string().optional().describe('The directory to search in. If not specified, the current working directory will be used. IMPORTANT: Omit this field to use the default directory. DO NOT enter "undefined" or "null" - simply omit it for the default behavior. Must be a valid directory path if provided.')
    }), XX5 = m.object({
        durationMs: m.number().describe("Time taken to execute the search in milliseconds"),
        numFiles: m.number().describe("Total number of files found"),
        filenames: m.array(m.string()).describe("Array of file paths that match the pattern"),
        truncated: m.boolean().describe("Whether results were truncated (limited to 100 files)")
    }), vP = {
        name: qV,
        async description() {
            return gn1
        },
        userFacingName: lZ2,
        getToolUseSummary: sZ2,
        isEnabled() {
            return !0
        },
        inputSchema: JX5,
        outputSchema: XX5,
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        isSearchOrReadCommand() {
            return {
                isSearch: !0,
                isRead: !1
            }
        },
        getPath({
            path: A
        }) {
            return A ? q4(A) : t1()
        },
        async validateInput({
            path: A
        }) {
            if (A) {
                let Q = jA(),
                    B = q4(A);
                if (!Q.existsSync(B)) return {
                    result: !1,
                    message: `Directory does not exist: ${A}`,
                    errorCode: 1
                };
                if (!Q.statSync(B).isDirectory()) return {
                    result: !1,
                    message: `Path is not a directory: ${A}`,
                    errorCode: 2
                }
            }
            return {
                result: !0
            }
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return Ia(vP, A, B.toolPermissionContext)
        },
        async prompt() {
            return gn1
        },
        renderToolUseMessage: iZ2,
        renderToolUseRejectedMessage: nZ2,
        renderToolUseErrorMessage: aZ2,
        renderToolUseProgressMessage: oZ2,
        renderToolResultMessage: rZ2,
        async call(A, {
            abortController: Q,
            getAppState: B
        }) {
            let G = Date.now(),
                Z = await B(),
                {
                    files: Y,
                    truncated: J
                } = await eZ2(A.pattern, vP.getPath(A), {
                    limit: 100,
                    offset: 0
                }, Q.signal, Z.toolPermissionContext);
            return {
                data: {
                    filenames: Y,
                    durationMs: Date.now() - G,
                    numFiles: Y.length,
                    truncated: J
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            if (A.filenames.length === 0) return {
                tool_use_id: Q,
                type: "tool_result",
                content: "No files found"
            };
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: [...A.filenames, ...A.truncated ? ["(Results are truncated. Consider using a more specific path or pattern.)"] : []].join(`
`)
            }
        }
    }
});
