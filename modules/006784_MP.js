class MP {
    static instance;
    baseline = new Map;
    initialized = !1;
    mcpClient;
    lastProcessedTimestamps = new Map;
    rightFileDiagnosticsState = new Map;
    static getInstance() {
        if (!MP.instance) MP.instance = new MP;
        return MP.instance
    }
    initialize(A) {
        if (this.initialized) return;
        this.mcpClient = A, this.initialized = !0
    }
    async shutdown() {
        this.initialized = !1, this.baseline.clear()
    }
    reset() {
        this.baseline.clear(), this.rightFileDiagnosticsState.clear()
    }
    normalizeFileUri(A) {
        let Q = ["file://", "_claude_fs_right:", "_claude_fs_left:"];
        for (let B of Q)
            if (A.startsWith(B)) return A.slice(B.length);
        return A
    }
    async ensureFileOpened(A) {
        if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") return;
        try {
            await Gm("openFile", {
                filePath: A,
                preview: !1,
                startText: "",
                endText: "",
                selectToEndOfLine: !1,
                makeFrontmost: !1
            }, this.mcpClient)
        } catch (Q) {
            t(Q)
        }
    }
    async beforeFileEdited(A) {
        if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") return;
        let Q = Date.now();
        try {
            let B = await Gm("getDiagnostics", {
                    uri: `file://${A}`
                }, this.mcpClient),
                G = this.parseDiagnosticResult(B)[0];
            if (G) {
                if (A !== this.normalizeFileUri(G.uri)) {
                    t(new v82(`Diagnostics file path mismatch: expected ${A}, got ${G.uri})`));
                    return
                }
                this.baseline.set(A, G.diagnostics), this.lastProcessedTimestamps.set(A, Q)
            } else this.baseline.set(A, []), this.lastProcessedTimestamps.set(A, Q)
        } catch (B) {}
    }
    async getNewDiagnostics() {
        if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") return [];
        let A = [];
        try {
            let Z = await Gm("getDiagnostics", {}, this.mcpClient);
            A = this.parseDiagnosticResult(Z)
        } catch (Z) {
            return []
        }
        let Q = A.filter((Z) => this.baseline.has(this.normalizeFileUri(Z.uri))).filter((Z) => Z.uri.startsWith("file://")),
            B = new Map;
        A.filter((Z) => this.baseline.has(this.normalizeFileUri(Z.uri))).filter((Z) => Z.uri.startsWith("_claude_fs_right:")).forEach((Z) => {
            B.set(this.normalizeFileUri(Z.uri), Z)
        });
        let G = [];
        for (let Z of Q) {
            let Y = this.normalizeFileUri(Z.uri),
                J = this.baseline.get(Y) || [],
                X = B.get(Y),
                I = Z;
            if (X) {
                let K = this.rightFileDiagnosticsState.get(Y);
                if (!K || !this.areDiagnosticArraysEqual(K, X.diagnostics)) I = X;
                this.rightFileDiagnosticsState.set(Y, X.diagnostics)
            }
            let W = I.diagnostics.filter((K) => !J.some((V) => this.areDiagnosticsEqual(K, V)));
            if (W.length > 0) G.push({
                uri: Z.uri,
                diagnostics: W
            });
            this.baseline.set(Y, I.diagnostics)
        }
        return G
    }
    parseDiagnosticResult(A) {
        if (Array.isArray(A)) {
            let Q = A.find((B) => B.type === "text");
            if (Q && "text" in Q) return JSON.parse(Q.text)
        }
        return []
    }
    areDiagnosticsEqual(A, Q) {
        return A.message === Q.message && A.severity === Q.severity && A.source === Q.source && A.code === Q.code && A.range.start.line === Q.range.start.line && A.range.start.character === Q.range.start.character && A.range.end.line === Q.range.end.line && A.range.end.character === Q.range.end.character
    }
    areDiagnosticArraysEqual(A, Q) {
        if (A.length !== Q.length) return !1;
        return A.every((B) => Q.some((G) => this.areDiagnosticsEqual(B, G))) && Q.every((B) => A.some((G) => this.areDiagnosticsEqual(G, B)))
    }
    isLinterDiagnostic(A) {
        let Q = ["eslint", "eslint-plugin", "tslint", "prettier", "stylelint", "jshint", "standardjs", "xo", "rome", "biome", "deno-lint", "rubocop", "pylint", "flake8", "black", "ruff", "clippy", "rustfmt", "golangci-lint", "gofmt", "swiftlint", "detekt", "ktlint", "checkstyle", "pmd", "sonarqube", "sonarjs"];
        if (!A.source) return !1;
        let B = A.source.toLowerCase();
        return Q.some((G) => B.includes(G))
    }
    async handleQueryStart(A) {
        if (!this.initialized) {
            let Q = jw(A);
            if (Q) this.initialize(Q)
        } else this.reset()
    }
    static formatDiagnosticsSummary(A) {
        return A.map((Q) => {
            let B = Q.uri.split("/").pop() || Q.uri,
                G = Q.diagnostics.map((Z) => {
                    return `  ${MP.getSeveritySymbol(Z.severity)} [Line ${Z.range.start.line+1}:${Z.range.start.character+1}] ${Z.message}${Z.code?` [${Z.code}]`:""}${Z.source?` (${Z.source})`:""}`
                }).join(`
`);
            return `${B}:
${G}`
        }).join(`

`)
    }
    static getSeveritySymbol(A) {
        return {
            Error: G1.cross,
            Warning: G1.warning,
            Info: G1.info,
            Hint: G1.star
        } [A] || G1.bullet
    }
}
