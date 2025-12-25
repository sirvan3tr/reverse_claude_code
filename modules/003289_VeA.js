class VeA {
    options;
    log;
    terminal;
    scheduleRender;
    isUnmounted = !1;
    isPaused = !1;
    container;
    rootNode;
    renderer;
    stylePool;
    exitPromise;
    restoreConsole;
    unsubscribeTTYHandlers;
    terminalColumns;
    terminalRows;
    currentNode = null;
    prevFrame;
    constructor(A) {
        this.options = A;
        if (pp1(this), this.options.patchConsole) this.restoreConsole = this.patchConsole();
        if (this.terminal = {
                stdout: A.stdout,
                stderr: A.stderr
            }, this.terminalColumns = A.stdout.columns || 80, this.terminalRows = A.stdout.rows || 24, this.stylePool = new Wl1, this.prevFrame = ptA(this.terminalRows, this.terminalColumns, this.stylePool), this.log = new zl1({
                debug: A.debug,
                isTTY: A.stdout.isTTY || !1,
                onFlicker: A.onFlicker,
                ink2: A.ink2,
                stylePool: this.stylePool
            }), this.scheduleRender = A.debug ? this.onRender : dp1(this.onRender, 32, {
                leading: !0,
                trailing: !0
            }), this.isUnmounted = !1, this.unsubscribeExit = QuA(this.unmount, {
                alwaysLast: !1
            }), A.stdout.isTTY) A.stdout.on("resize", this.handleResize), process.on("SIGCONT", this.handleResume), this.unsubscribeTTYHandlers = () => {
            A.stdout.off("resize", this.handleResize), process.off("SIGCONT", this.handleResume)
        };
        if (this.rootNode = UtA("ink-root"), this.renderer = Hl1(this.rootNode, this.stylePool), this.rootNode.onRender = this.scheduleRender, this.rootNode.onImmediateRender = this.onRender, this.rootNode.onComputeLayout = () => {
                if (this.isUnmounted) return;
                if (this.rootNode.yogaNode) this.rootNode.yogaNode.setWidth(this.terminalColumns), this.rootNode.yogaNode.calculateLayout(void 0, void 0, m1A.LTR)
            }, this.container = Mi.createContainer(this.rootNode, 0, null, !1, null, "id", rf, rf, rf, rf), process.env.DEV === "true") Mi.injectIntoDevTools({
            bundleType: 0,
            version: "16.13.1",
            rendererPackageName: "ink"
        })
    }
    handleResume = () => {
        if (!this.options.stdout.isTTY) return;
        this.prevFrame = ptA(this.prevFrame.rows, this.prevFrame.columns, this.stylePool), this.log.reset()
    };
    handleResize = () => {
        if (this.terminalColumns = this.options.stdout.columns || 80, this.terminalRows = this.options.stdout.rows || 24, this.currentNode !== null) this.render(this.currentNode)
    };
    resolveExitPromise = () => {};
    rejectExitPromise = () => {};
    unsubscribeExit = () => {};
    setTheme(A) {
        this.options.theme = A
    }
    onRender() {
        if (this.isUnmounted || this.isPaused) return;
        let A = this.options.stdout.rows || 24,
            Q = this.options.stdout.columns || 80,
            B = this.renderer({
                terminalWidth: Q,
                terminalRows: A,
                isTTY: this.options.stdout.isTTY,
                ink2: this.options.ink2,
                prevScreen: this.prevFrame.screen
            }),
            G = this.log.render(this.prevFrame, B);
        this.prevFrame = B;
        for (let Z of G)
            if (Z.type === "clearTerminal") this.options.onFlicker?.(B.outputHeight, B.rows, this.options.ink2, Z.reason);
        Sl1(this.terminal, xl1(G))
    }
    pause() {
        Mi.flushSyncFromReconciler(), this.onRender(), this.isPaused = !0
    }
    resume() {
        this.isPaused = !1, this.onRender()
    }
    stdinListeners = [];
    wasRawMode = !1;
    suspendStdin() {
        let A = this.options.stdin;
        if (!A.isTTY) return;
        A.listeners("readable").forEach((G) => {
            this.stdinListeners.push({
                event: "readable",
                listener: G
            }), A.removeListener("readable", G)
        });
        let B = A;
        if (B.isRaw && B.setRawMode) B.setRawMode(!1), this.wasRawMode = !0
    }
    resumeStdin() {
        let A = this.options.stdin;
        if (!A.isTTY) return;
        if (this.stdinListeners.forEach(({
                event: Q,
                listener: B
            }) => {
                A.addListener(Q, B)
            }), this.stdinListeners = [], this.wasRawMode) {
            let Q = A;
            if (Q.setRawMode) Q.setRawMode(!0);
            this.wasRawMode = !1
        }
    }
    render(A) {
        this.currentNode = A;
        let Q = lWB.default.createElement(KeA, {
            initialTheme: this.options.theme,
            stdin: this.options.stdin,
            stdout: this.options.stdout,
            stderr: this.options.stderr,
            exitOnCtrlC: this.options.exitOnCtrlC,
            onExit: this.unmount,
            ink2: this.options.ink2,
            terminalColumns: this.terminalColumns,
            terminalRows: this.terminalRows
        }, A);
        Mi.updateContainer(Q, this.container, null, rf)
    }
    unmount(A) {
        if (this.isUnmounted) return;
        if (this.onRender(), this.unsubscribeExit(), typeof this.restoreConsole === "function") this.restoreConsole();
        this.unsubscribeTTYHandlers?.();
        let Q = this.log.renderPreviousOutput_DEPRECATED(this.prevFrame);
        if (Sl1(this.terminal, xl1(Q)), this.isUnmounted = !0, this.scheduleRender.cancel?.(), Mi.updateContainer(null, this.container, null, rf), GT.delete(this.options.stdout), A instanceof Error) this.rejectExitPromise(A);
        else this.resolveExitPromise()
    }
    async waitUntilExit() {
        return this.exitPromise ||= new Promise((A, Q) => {
            this.resolveExitPromise = A, this.rejectExitPromise = Q
        }), this.exitPromise
    }
    resetLineCount() {
        if (this.options.stdout.isTTY && !this.options.debug) this.prevFrame = ptA(this.prevFrame.rows, this.prevFrame.columns, this.stylePool), this.log.reset()
    }
    patchConsole() {
        if (this.options.debug) return;
        return eYB((A, Q) => {
            if (A === "stdout") k(`console.log: ${Q}`);
            if (A === "stderr") t(Error(`console.error: ${Q}`))
        })
    }
}

