class I12 {
    currentSessionTag;
    currentSessionTitle;
    sessionFile = null;
    remoteIngressUrl = null;
    pendingWriteCount = 0;
    flushResolvers = [];
    constructor() {}
    incrementPendingWrites() {
        this.pendingWriteCount++
    }
    decrementPendingWrites() {
        if (this.pendingWriteCount--, this.pendingWriteCount === 0) {
            for (let A of this.flushResolvers) A();
            this.flushResolvers = []
        }
    }
    async trackWrite(A) {
        this.incrementPendingWrites();
        try {
            return await A()
        } finally {
            this.decrementPendingWrites()
        }
    }
    async flush() {
        if (this.pendingWriteCount === 0) return;
        return new Promise((A) => {
            this.flushResolvers.push(A)
        })
    }
    async removeMessageByUuid(A) {
        return this.trackWrite(async () => {
            if (this.sessionFile !== null) try {
                let B = (await xs3(this.sessionFile, {
                    encoding: "utf-8"
                })).split(`
`).filter((G) => {
                    if (!G.trim()) return !0;
                    try {
                        return JSON.parse(G).uuid !== A
                    } catch {
                        return !0
                    }
                });
                await ys3(this.sessionFile, B.join(`
`), {
                    encoding: "utf8"
                })
            } catch {}
        })
    }
    async insertMessageChain(A, Q = !1, B, G, Z) {
        return this.trackWrite(async () => {
            let Y = G ?? null,
                J;
            try {
                J = await dg()
            } catch {
                J = void 0
            }
            let X = h0(),
                I = PEA().get(X);
            for (let W of A) {
                let K = Xm(W),
                    V = {
                        parentUuid: K ? null : Y,
                        logicalParentUuid: K ? Y : void 0,
                        isSidechain: Q,
                        ...{},
                        userType: X12(),
                        cwd: t1(),
                        sessionId: X,
                        version: {
                            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                            PACKAGE_URL: "@anthropic-ai/claude-code",
                            README_URL: "https://code.claude.com/docs/en/overview",
                            VERSION: "2.0.76",
                            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                            BUILD_TIME: "2025-12-22T23:56:12Z"
                        }.VERSION,
                        gitBranch: J,
                        agentId: B,
                        slug: I,
                        ...W
                    };
                await this.appendEntry(V), Y = W.uuid
            }
        })
    }
    async insertFileHistorySnapshot(A, Q, B) {
        return this.trackWrite(async () => {
            let G = {
                type: "file-history-snapshot",
                messageId: A,
                snapshot: Q,
                isSnapshotUpdate: B
            };
            await this.appendEntry(G)
        })
    }
    async insertQueueOperation(A) {
        return this.trackWrite(async () => {
            await this.appendEntry(A)
        })
    }
    async appendEntry(A, Q = h0()) {
        let B = process.env.TEST_ENABLE_SESSION_PERSISTENCE === "true";
        if (vs3() === "test" && !B || zQ()?.cleanupPeriodDays === 0 || mt()) return;
        let G = jA(),
            Z = h0(),
            Y = Q === Z,
            J = Y ? this.ensureCurrentSessionFile() : this.getExistingSessionFile(Q);
        if (!J) {
            t(Error(`appendEntry: session file not found for ${Y?"current":"other"} session ${Q}`));
            return
        }
        if (A.type === "summary") G.appendFileSync(J, JSON.stringify(A) + `
`, {
            mode: 384
        });
        else if (A.type === "custom-title") G.appendFileSync(J, JSON.stringify(A) + `
`, {
            mode: 384
        });
        else if (A.type === "tag") G.appendFileSync(J, JSON.stringify(A) + `
`, {
            mode: 384
        });
        else if (A.type === "file-history-snapshot") G.appendFileSync(J, JSON.stringify(A) + `
`, {
            mode: 384
        });
        else {
            let X = await E12(Q);
            if (A.type === "queue-operation") G.appendFileSync(J, JSON.stringify(A) + `
`, {
                mode: 384
            });
            else {
                let I = A.isSidechain && A.agentId !== void 0,
                    W = I ? DWA(Y$(A.agentId)) : J;
                if (I) try {
                    G.statSync(W)
                } catch {
                    let K = vK(xa);
                    try {
                        G.statSync(K)
                    } catch {
                        G.mkdirSync(K)
                    }
                    G.writeFileSync(W, "", {
                        encoding: "utf8",
                        flush: !0,
                        mode: 384
                    })
                }
                if (!X.has(A.uuid)) {
                    if (G.appendFileSync(W, JSON.stringify(A) + `
`, {
                            mode: 384
                        }), X.add(A.uuid), this.remoteIngressUrl && jTA(A)) await this.persistToRemote(Q, A)
                }
            }
        }
    }
    ensureCurrentSessionFile() {
        let A = jA();
        if (this.sessionFile === null) {
            let Q = vK(xa);
            try {
                A.statSync(Q)
            } catch {
                A.mkdirSync(Q)
            }
            this.sessionFile = VP();
            try {
                A.statSync(this.sessionFile)
            } catch {
                A.writeFileSync(this.sessionFile, "", {
                    encoding: "utf8",
                    flush: !0,
                    mode: 384
                })
            }
        }
        try {
            A.statSync(this.sessionFile)
        } catch {
            let Q = vK(xa);
            try {
                A.statSync(Q)
            } catch {
                A.mkdirSync(Q)
            }
            A.writeFileSync(this.sessionFile, "", {
                encoding: "utf8",
                flush: !0,
                mode: 384
            })
        }
        return this.sessionFile
    }
    getExistingSessionFile(A) {
        let Q = HWA(A);
        return jA().existsSync(Q) ? Q : null
    }
    async persistToRemote(A, Q) {
        if (!this.remoteIngressUrl) return;
        if (!await eA2(A, Q, this.remoteIngressUrl)) throw n("tengu_session_persistence_failed", {}), Error("Failed to persist session log to remote")
    }
    setRemoteIngressUrl(A) {
        this.remoteIngressUrl = A, k(`Remote persistence enabled with URL: ${A}`)
    }
    async getLastLog(A) {
        let {
            messages: Q
        } = await $50(A);
        if (Q.size === 0) return null;
        let G = Array.from(Q.values()).filter((Y) => !Y.isSidechain).sort((Y, J) => new Date(J.timestamp).getTime() - new Date(Y.timestamp).getTime())[0];
        if (!G) return null;
        return VWA(Q, G)
    }
}
