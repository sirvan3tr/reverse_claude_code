var aN = O(() => {
    o2();
    K2();
    o0();
    J0A();
    DLA();
    i9();
    U11();
    c1();
    wV();
    NY();
    Cn1();
    EB();
    FR();
    HQ();
    t00();
    K91();
    i9();
    KP3 = [];
    D91 = class D91 extends Error {
        tokenCount;
        maxTokens;
        constructor(A, Q) {
            super(`File content (${A} tokens) exceeds maximum allowed tokens (${Q}). Please use offset and limit parameters to read specific portions of the file, or use the GrepTool to search for specific content.`);
            this.tokenCount = A;
            this.maxTokens = Q;
            this.name = "MaxFileReadTokenExceededError"
        }
    };
    V91 = new Set(["png", "jpg", "jpeg", "gif", "webp"]), VP3 = new Set(["mp3", "wav", "flac", "ogg", "aac", "m4a", "wma", "aiff", "opus", "mp4", "avi", "mov", "wmv", "flv", "mkv", "webm", "m4v", "mpeg", "mpg", "zip", "rar", "tar", "gz", "bz2", "7z", "xz", "z", "tgz", "iso", "exe", "dll", "so", "dylib", "app", "msi", "deb", "rpm", "bin", "dat", "db", "sqlite", "sqlite3", "mdb", "idx", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "odt", "ods", "odp", "ttf", "otf", "woff", "woff2", "eot", "psd", "ai", "eps", "sketch", "fig", "xd", "blend", "obj", "3ds", "max", "class", "jar", "war", "pyc", "pyo", "rlib", "swf", "fla"]), HP3 = m.strictObject({
        file_path: m.string().describe("The absolute path to the file to read"),
        offset: m.number().optional().describe("The line number to start reading from. Only provide if the file is too large to read at once"),
        limit: m.number().optional().describe("The number of lines to read. Only provide if the file is too large to read at once.")
    }), DP3 = m.enum(["image/jpeg", "image/png", "image/gif", "image/webp"]), FP3 = m.discriminatedUnion("type", [m.object({
        type: m.literal("text"),
        file: m.object({
            filePath: m.string().describe("The path to the file that was read"),
            content: m.string().describe("The content of the file"),
            numLines: m.number().describe("Number of lines in the returned content"),
            startLine: m.number().describe("The starting line number"),
            totalLines: m.number().describe("Total number of lines in the file")
        })
    }), m.object({
        type: m.literal("image"),
        file: m.object({
            base64: m.string().describe("Base64-encoded image data"),
            type: DP3.describe("The MIME type of the image"),
            originalSize: m.number().describe("Original file size in bytes"),
            dimensions: m.object({
                originalWidth: m.number().optional().describe("Original image width in pixels"),
                originalHeight: m.number().optional().describe("Original image height in pixels"),
                displayWidth: m.number().optional().describe("Displayed image width in pixels (after resizing)"),
                displayHeight: m.number().optional().describe("Displayed image height in pixels (after resizing)")
            }).optional().describe("Image dimension info for coordinate mapping")
        })
    }), m.object({
        type: m.literal("notebook"),
        file: m.object({
            filePath: m.string().describe("The path to the notebook file"),
            cells: m.array(m.any()).describe("Array of notebook cells")
        })
    }), m.object({
        type: m.literal("pdf"),
        file: m.object({
            filePath: m.string().describe("The path to the PDF file"),
            base64: m.string().describe("Base64-encoded PDF data"),
            originalSize: m.number().describe("Original file size in bytes")
        })
    })]), W3 = {
        name: T3,
        strict: !0,
        input_examples: [{
            file_path: "/Users/username/project/src/index.ts"
        }, {
            file_path: "/Users/username/project/README.md",
            limit: 100,
            offset: 0
        }],
        async description() {
            return IzB
        },
        async prompt() {
            return WzB
        },
        inputSchema: HP3,
        outputSchema: FP3,
        userFacingName: HdB,
        getToolUseSummary: DdB,
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        isSearchOrReadCommand() {
            return {
                isSearch: !1,
                isRead: !0
            }
        },
        getPath({
            file_path: A
        }) {
            return A || t1()
        },
        async checkPermissions(A, Q) {
            let B = await Q.getAppState();
            return Ia(W3, A, B.toolPermissionContext)
        },
        renderToolUseMessage: JdB,
        renderToolUseTag: XdB,
        renderToolUseProgressMessage: IdB,
        renderToolResultMessage: WdB,
        renderToolUseRejectedMessage: KdB,
        renderToolUseErrorMessage: VdB,
        async validateInput({
            file_path: A,
            offset: Q,
            limit: B
        }, G) {
            let Z = jA(),
                Y = Xa(A),
                J = await G.getAppState();
            if (wF(Y, J.toolPermissionContext, "read", "deny") !== null) return {
                result: !1,
                message: "File is in a directory that is denied by your permission settings.",
                errorCode: 1
            };
            if (Y.startsWith("\\\\") || Y.startsWith("//")) return {
                result: !0
            };
            if (!Z.existsSync(Y)) {
                let F = F91(Y),
                    E = "File does not exist.",
                    z = t1(),
                    $ = nQ();
                if (z !== $) E += ` Current working directory: ${z}`;
                if (F) E += ` Did you mean ${F}?`;
                return {
                    result: !1,
                    message: E,
                    errorCode: 2
                }
            }
            let W = e00.extname(Y).toLowerCase();
            if (VP3.has(W.slice(1)) && !(VJA() && lA1(W))) return {
                result: !1,
                message: `This tool cannot read binary files. The file appears to be a binary ${W} file. Please use appropriate tools for binary file analysis.`,
                errorCode: 4
            };
            let V = Z.statSync(Y).size;
            if (V === 0) {
                if (V91.has(W.slice(1))) return {
                    result: !1,
                    message: "Empty image files cannot be processed.",
                    errorCode: 5
                }
            }
            let H = W === ".ipynb",
                D = VJA() && lA1(W);
            if (!V91.has(W.slice(1)) && !H && !D) {
                if (!E91(Y) && !Q && !B) return {
                    result: !1,
                    message: AQ0(V),
                    meta: {
                        fileSize: V
                    },
                    errorCode: 6
                }
            }
            return {
                result: !0
            }
        },
        async call({
            file_path: A,
            offset: Q = 1,
            limit: B = void 0
        }, G) {
            let {
                readFileState: Z,
                fileReadingLimits: Y
            } = G, J = K_A, X = Y?.maxTokens ?? QQ0, I = e00.extname(A).toLowerCase().slice(1), W = Xa(A);
            if (I === "ipynb") {
                let E = MCB(W),
                    z = JSON.stringify(E);
                if (z.length > J) throw Error(`Notebook content (${HI(z.length)}) exceeds maximum allowed size (${HI(J)}). Use ${O4} with jq to read specific portions:
  cat "${A}" | jq '.cells[:20]' # First 20 cells
  cat "${A}" | jq '.cells[100:120]' # Cells 100-120
  cat "${A}" | jq '.cells | length' # Count total cells
  cat "${A}" | jq '.cells[] | select(.cell_type=="code") | .source' # All code sources`);
                await EdB(z, I, {
                    maxSizeBytes: J,
                    maxTokens: X
                }), Z.set(W, {
                    content: z,
                    timestamp: Ew(W),
                    offset: Q,
                    limit: B
                }), G.nestedMemoryAttachmentTriggers?.add(W);
                let $ = {
                    type: "notebook",
                    file: {
                        filePath: A,
                        cells: E
                    }
                };
                return ev({
                    operation: "read",
                    tool: "FileReadTool",
                    filePath: W,
                    content: z
                }), {
                    data: $
                }
            }
            if (V91.has(I)) {
                let E = await BQ0(W, X, I);
                G.nestedMemoryAttachmentTriggers?.add(W), ev({
                    operation: "read",
                    tool: "FileReadTool",
                    filePath: W,
                    content: E.file.base64
                });
                let z = E.file.dimensions ? HLA(E.file.dimensions) : null;
                return {
                    data: E,
                    ...z && {
                        newMessages: [f0({
                            content: z,
                            isMeta: !0
                        })]
                    }
                }
            }
            if (VJA() && lA1(I)) {
                let E = await XzB(W);
                return ev({
                    operation: "read",
                    tool: "FileReadTool",
                    filePath: W,
                    content: E.file.base64
                }), {
                    data: E,
                    newMessages: [f0({
                        content: [{
                            type: "document",
                            source: {
                                type: "base64",
                                media_type: "application/pdf",
                                data: E.file.base64
                            }
                        }],
                        isMeta: !0
                    })]
                }
            }
            let K = Q === 0 ? 0 : Q - 1,
                {
                    content: V,
                    lineCount: H,
                    totalLines: D
                } = zdB(W, K, B);
            if (V.length > J) throw Error(AQ0(V.length, J));
            await EdB(V, I, {
                maxSizeBytes: J,
                maxTokens: X
            }), Z.set(W, {
                content: V,
                timestamp: Ew(W),
                offset: Q,
                limit: B
            }), G.nestedMemoryAttachmentTriggers?.add(W);
            for (let E of KP3) E(W, V);
            let F = {
                type: "text",
                file: {
                    filePath: A,
                    content: V,
                    numLines: H,
                    startLine: Q,
                    totalLines: D
                }
            };
            return ev({
                operation: "read",
                tool: "FileReadTool",
                filePath: W,
                content: V
            }), {
                data: F
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            switch (A.type) {
                case "image":
                    return {
                        tool_use_id: Q, type: "tool_result", content: [{
                            type: "image",
                            source: {
                                type: "base64",
                                data: A.file.base64,
                                media_type: A.file.type
                            }
                        }]
                    };
                case "notebook":
                    return RCB(A.file.cells, Q);
                case "pdf":
                    return {
                        tool_use_id: Q, type: "tool_result", content: `PDF file read: ${A.file.filePath} (${HI(A.file.originalSize)})`
                    };
                case "text": {
                    let B;
                    if (A.file.content) B = Wa(A.file) + EP3;
                    else B = A.file.totalLines === 0 ? "<system-reminder>Warning: the file exists but the contents are empty.</system-reminder>" : `<system-reminder>Warning: the file exists but is shorter than the provided offset (${A.file.startLine}). The file has ${A.file.totalLines} lines.</system-reminder>`;
                    return {
                        tool_use_id: Q,
                        type: "tool_result",
                        content: B
                    }
                }
            }
        }
    }
});

