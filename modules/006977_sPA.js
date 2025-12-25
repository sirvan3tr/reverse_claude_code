var sPA = O(() => {
    o2();
    K2();
    lY();
    yx();
    $T();
    NY();
    HQ();
    cZ2();
    Im();
    GX5 = m.strictObject({
        pattern: m.string().describe("The regular expression pattern to search for in file contents"),
        path: m.string().optional().describe("File or directory to search in (rg PATH). Defaults to current working directory."),
        glob: m.string().optional().describe('Glob pattern to filter files (e.g. "*.js", "*.{ts,tsx}") - maps to rg --glob'),
        output_mode: m.enum(["content", "files_with_matches", "count"]).optional().describe('Output mode: "content" shows matching lines (supports -A/-B/-C context, -n line numbers, head_limit), "files_with_matches" shows file paths (supports head_limit), "count" shows match counts (supports head_limit). Defaults to "files_with_matches".'),
        "-B": m.number().optional().describe('Number of lines to show before each match (rg -B). Requires output_mode: "content", ignored otherwise.'),
        "-A": m.number().optional().describe('Number of lines to show after each match (rg -A). Requires output_mode: "content", ignored otherwise.'),
        "-C": m.number().optional().describe('Number of lines to show before and after each match (rg -C). Requires output_mode: "content", ignored otherwise.'),
        "-n": m.boolean().optional().describe('Show line numbers in output (rg -n). Requires output_mode: "content", ignored otherwise. Defaults to true.'),
        "-i": m.boolean().optional().describe("Case insensitive search (rg -i)"),
        type: m.string().optional().describe("File type to search (rg --type). Common types: js, py, rust, go, java, etc. More efficient than include for standard file types."),
        head_limit: m.number().optional().describe('Limit output to first N lines/entries, equivalent to "| head -N". Works across all output modes: content (limits output lines), files_with_matches (limits file paths), count (limits count entries). Defaults to 0 (unlimited).'),
        offset: m.number().optional().describe('Skip first N lines/entries before applying head_limit, equivalent to "| tail -n +N | head -N". Works across all output modes. Defaults to 0.'),
        multiline: m.boolean().optional().describe("Enable multiline mode where . matches newlines and patterns can span lines (rg -U --multiline-dotall). Default: false.")
    }), ZX5 = [".git", ".svn", ".hg", ".bzr"];
    YX5 = m.object({
        mode: m.enum(["content", "files_with_matches", "count"]).optional(),
        numFiles: m.number(),
        filenames: m.array(m.string()),
        content: m.string().optional(),
        numLines: m.number().optional(),
        numMatches: m.number().optional(),
        appliedLimit: m.number().optional(),
        appliedOffset: m.number().optional()
    }), xm = {
        name: OX,
        strict: !0,
        input_examples: [{
            pattern: "TODO",
            output_mode: "files_with_matches"
        }, {
            pattern: "function.*export",
            glob: "*.ts",
            output_mode: "content",
            "-n": !0
        }, {
            pattern: "error",
            "-i": !0,
            type: "js"
        }],
        async description() {
            return un1()
        },
        userFacingName() {
            return "Search"
        },
        getToolUseSummary: pZ2,
        isEnabled() {
            return !0
        },
        inputSchema: GX5,
        outputSchema: YX5,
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
            return A || t1()
        },
        async validateInput({
            path: A
        }) {
            if (A) {
                let Q = jA(),
                    B = q4(A);
                if (!Q.existsSync(B)) return {
                    result: !1,
                    message: `Path does not exist: ${A}`,
                    errorCode: 1
                }
            }
            return {
                result: !0
            }
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return Ia(xm, A, B.toolPermissionContext)
        },
        async prompt() {
            return un1()
        },
        renderToolUseMessage: hZ2,
        renderToolUseRejectedMessage: gZ2,
        renderToolUseErrorMessage: uZ2,
        renderToolUseProgressMessage: mZ2,
        renderToolResultMessage: dZ2,
        mapToolResultToToolResultBlockParam({
            mode: A = "files_with_matches",
            numFiles: Q,
            filenames: B,
            content: G,
            numLines: Z,
            numMatches: Y,
            appliedLimit: J,
            appliedOffset: X
        }, I) {
            if (A === "content") {
                let H = vY0(J, X),
                    D = SY0(G || "No matches found"),
                    F = H ? `${D}

[Showing results with pagination = ${H}]` : D;
                return {
                    tool_use_id: I,
                    type: "tool_result",
                    content: F
                }
            }
            if (A === "count") {
                let H = vY0(J, X),
                    F = SY0(G || "No matches found"),
                    E = Y ?? 0,
                    z = Q ?? 0,
                    $ = `

Found ${E} total ${E===1?"occurrence":"occurrences"} across ${z} ${z===1?"file":"files"}.${H?` with pagination = ${H}`:""}`;
                return {
                    tool_use_id: I,
                    type: "tool_result",
                    content: F + $
                }
            }
            let W = vY0(J, X);
            if (Q === 0) return {
                tool_use_id: I,
                type: "tool_result",
                content: "No files found"
            };
            let K = `Found ${Q} file${Q===1?"":"s"}${W?` ${W}`:""}
${B.join(`
`)}`,
                V = SY0(K);
            return {
                tool_use_id: I,
                type: "tool_result",
                content: V
            }
        },
        async call({
            pattern: A,
            path: Q,
            glob: B,
            type: G,
            output_mode: Z = "files_with_matches",
            "-B": Y,
            "-A": J,
            "-C": X,
            "-n": I = !0,
            "-i": W = !1,
            head_limit: K,
            offset: V = 0,
            multiline: H = !1
        }, {
            abortController: D,
            getAppState: F
        }) {
            let E = Q ? q4(Q) : t1(),
                z = ["--hidden"];
            for (let S of ZX5) z.push("--glob", `!${S}`);
            if (z.push("--max-columns", "500"), H) z.push("-U", "--multiline-dotall");
            if (W) z.push("-i");
            if (Z === "files_with_matches") z.push("-l");
            else if (Z === "count") z.push("-c");
            if (I && Z === "content") z.push("-n");
            if (X !== void 0 && Z === "content") z.push("-C", X.toString());
            else if (Z === "content") {
                if (Y !== void 0) z.push("-B", Y.toString());
                if (J !== void 0) z.push("-A", J.toString())
            }
            if (A.startsWith("-")) z.push("-e", A);
            else z.push(A);
            if (G) z.push("--type", G);
            if (B) {
                let S = [],
                    u = B.split(/\s+/);
                for (let g of u)
                    if (g.includes("{") && g.includes("}")) S.push(g);
                    else S.push(...g.split(",").filter(Boolean));
                for (let g of S.filter(Boolean)) z.push("--glob", g)
            }
            let $ = await F(),
                L = xKA(yKA($.toolPermissionContext), t1());
            for (let S of L) {
                let u = S.startsWith("/") ? `!${S}` : `!**/${S}`;
                z.push("--glob", u)
            }
            let N = await xx(z, E, D.signal);
            if (Z === "content") {
                let S = N.map((s) => {
                        let c = s.indexOf(":");
                        if (c > 0) {
                            let v = s.substring(0, c),
                                d = s.substring(c);
                            return yY0(v) + d
                        }
                        return s
                    }),
                    u = xY0(S, K, V);
                return {
                    data: {
                        mode: "content",
                        numFiles: 0,
                        filenames: [],
                        content: u.join(`
`),
                        numLines: u.length,
                        ...K !== void 0 && {
                            appliedLimit: K
                        },
                        ...V > 0 && {
                            appliedOffset: V
                        }
                    }
                }
            }
            if (Z === "count") {
                let S = N.map((v) => {
                        let d = v.lastIndexOf(":");
                        if (d > 0) {
                            let e = v.substring(0, d),
                                QA = v.substring(d);
                            return yY0(e) + QA
                        }
                        return v
                    }),
                    u = xY0(S, K, V),
                    g = 0,
                    s = 0;
                for (let v of u) {
                    let d = v.lastIndexOf(":");
                    if (d > 0) {
                        let e = v.substring(d + 1),
                            QA = parseInt(e, 10);
                        if (!isNaN(QA)) g += QA, s += 1
                    }
                }
                return {
                    data: {
                        mode: "count",
                        numFiles: s,
                        filenames: [],
                        content: u.join(`
`),
                        numMatches: g,
                        ...K !== void 0 && {
                            appliedLimit: K
                        },
                        ...V > 0 && {
                            appliedOffset: V
                        }
                    }
                }
            }
            let M = await Promise.all(N.map((S) => jA().stat(S))),
                R = N.map((S, u) => [S, M[u]]).sort((S, u) => {
                    let g = (u[1].mtimeMs ?? 0) - (S[1].mtimeMs ?? 0);
                    if (g === 0) return S[0].localeCompare(u[0]);
                    return g
                }).map((S) => S[0]),
                P = xY0(R, K, V).map(yY0);
            return {
                data: {
                    mode: "files_with_matches",
                    filenames: P,
                    numFiles: P.length,
                    ...K !== void 0 && {
                        appliedLimit: K
                    },
                    ...V > 0 && {
                        appliedOffset: V
                    }
                }
            }
        }
    }
});

