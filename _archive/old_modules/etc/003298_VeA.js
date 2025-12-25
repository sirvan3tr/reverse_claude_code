class VeA {
    options;
    log;
    terminal;
    scheduleRender;
    isUnmounted = false; // Initialize to false explicitly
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
        console.error("[DEBUG] VeA constructor called");
        this.options = A;
        console.error("[DEBUG] VeA: calling pp1()");
        pp1(this);
        console.error("[DEBUG] VeA: pp1() completed");
        if (this.options.patchConsole) {
            process.stderr.write("[DEBUG] VeA: patchConsole option is true, calling patchConsole()\n");
            this.restoreConsole = this.patchConsole();
            process.stderr.write(`[DEBUG] VeA: patchConsole() returned, restoreConsole type: ${typeof this.restoreConsole}\n`);
        } else {
            process.stderr.write("[DEBUG] VeA: patchConsole option is false, skipping\n");
        }
        process.stderr.write("[DEBUG] VeA: creating terminal object\n");
        this.terminal = {
            stdout: A.stdout,
            stderr: A.stderr
        };
        process.stderr.write("[DEBUG] VeA: terminal created\n");
        this.terminalColumns = A.stdout.columns || 80;
        this.terminalRows = A.stdout.rows || 24;
        process.stderr.write(`[DEBUG] VeA: terminal dimensions: ${this.terminalColumns} x ${this.terminalRows}\n`);
        this.stylePool = new Wl1;
        process.stderr.write("[DEBUG] VeA: stylePool created\n");
        this.prevFrame = ptA(this.terminalRows, this.terminalColumns, this.stylePool);
        process.stderr.write("[DEBUG] VeA: prevFrame created\n");
        this.log = new zl1({
            debug: A.debug,
            isTTY: A.stdout.isTTY || !1,
            onFlicker: A.onFlicker,
            ink2: A.ink2,
            stylePool: this.stylePool
        });
        process.stderr.write("[DEBUG] VeA: log created\n");
        this.scheduleRender = A.debug ? this.onRender : dp1(this.onRender, 32, {
            leading: !0,
            trailing: !0
        });
        process.stderr.write("[DEBUG] VeA: scheduleRender created\n");
        this.isUnmounted = false; // Initialize to false explicitly
        process.stderr.write(`[DEBUG] VeA constructor: initialized isUnmounted to ${this.isUnmounted}\n`);
        this.unsubscribeExit = QuA(this.unmount, {
            alwaysLast: !1
        });
        process.stderr.write("[DEBUG] VeA: unsubscribeExit set\n");
        if (A.stdout.isTTY) {
            A.stdout.on("resize", this.handleResize);
            process.on("SIGCONT", this.handleResume);
            this.unsubscribeTTYHandlers = () => {
                A.stdout.off("resize", this.handleResize);
                process.off("SIGCONT", this.handleResume);
            };
            process.stderr.write("[DEBUG] VeA: TTY handlers set up\n");
        }
        process.stderr.write("[DEBUG] VeA: creating rootNode\n");
        this.rootNode = UtA("ink-root");
        process.stderr.write("[DEBUG] VeA: rootNode created, creating renderer\n");
        this.renderer = Hl1(this.rootNode, this.stylePool);
        process.stderr.write("[DEBUG] VeA: renderer created, setting up callbacks\n");
        this.rootNode.onRender = this.scheduleRender;
        this.rootNode.onImmediateRender = this.onRender;
        // Store reference to VeA instance on rootNode for debugging
        this.rootNode._veAInstance = this;
        this.rootNode.onComputeLayout = () => {
            process.stderr.write(`[DEBUG] onComputeLayout called, instance ID: ${this._instanceId}, isUnmounted: ${this.isUnmounted}\n`);
            process.stderr.write(`[DEBUG] onComputeLayout: this.constructor.name: ${this.constructor?.name || 'unknown'}\n`);
            // Always reset isUnmounted if it's incorrectly set - don't let it block rendering
            if (this.isUnmounted) {
                process.stderr.write(`[DEBUG] onComputeLayout: WARNING - isUnmounted is true but unmount() was not called! Instance ID: ${this._instanceId}\n`);
                process.stderr.write(`[DEBUG] onComputeLayout: Resetting isUnmounted to false to allow rendering\n`);
                this.isUnmounted = false;
            }
            if (this.rootNode.yogaNode) {
                process.stderr.write(`[DEBUG] onComputeLayout: setting width to ${this.terminalColumns} and calculating layout\n`);
                this.rootNode.yogaNode.setWidth(this.terminalColumns);
                this.rootNode.yogaNode.calculateLayout(void 0, void 0, m1A.LTR);
                process.stderr.write(`[DEBUG] onComputeLayout: layout calculated\n`);
            } else {
                process.stderr.write("[DEBUG] onComputeLayout: rootNode.yogaNode is null/undefined\n");
            }
        };
        process.stderr.write("[DEBUG] VeA: about to create React container\n");
        this.container = Mi.createContainer(this.rootNode, 0, null, !1, null, "id", rf, rf, rf, rf);
        process.stderr.write(`[DEBUG] VeA: React container created, container.current: ${this.container?.current ? 'exists' : 'null'}\n`);
        if (process.env.DEV === "true") Mi.injectIntoDevTools({
            bundleType: 0,
            version: "16.13.1",
            rendererPackageName: "ink"
        });
        process.stderr.write(`[DEBUG] VeA constructor: isUnmounted = ${this.isUnmounted}\n`);
        process.stderr.write(`[DEBUG] VeA constructor: this instance ID = ${Math.random().toString(36).substr(2, 9)}\n`);
        // Store instance ID for debugging
        this._instanceId = Math.random().toString(36).substr(2, 9);
        process.stderr.write(`[DEBUG] VeA constructor: stored instance ID = ${this._instanceId}\n`);
        process.stderr.write("[DEBUG] VeA constructor completed\n");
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
        process.stderr.write(`[DEBUG] onRender called, isUnmounted: ${this.isUnmounted}, isPaused: ${this.isPaused}\n`);
        // Always reset isUnmounted if it's incorrectly set - don't let it block rendering
        if (this.isUnmounted) {
            process.stderr.write(`[DEBUG] onRender: WARNING - isUnmounted is true but unmount() was not called! Resetting to false.\n`);
            this.isUnmounted = false;
        }
        if (this.isPaused) {
            process.stderr.write("[DEBUG] onRender: returning early due to paused\n");
            return;
        }
        let A = this.options.stdout.rows || 24,
            Q = this.options.stdout.columns || 80;
        process.stderr.write(`[DEBUG] onRender: terminal dimensions: ${Q} x ${A}, isTTY: ${this.options.stdout.isTTY}\n`);
        process.stderr.write(`[DEBUG] onRender: rootNode exists: ${!!this.rootNode}, rootNode.yogaNode exists: ${!!(this.rootNode?.yogaNode)}\n`);
        if (this.rootNode) {
            process.stderr.write(`[DEBUG] onRender: rootNode.childNodes.length: ${this.rootNode.childNodes?.length || 0}\n`);
            if (this.rootNode.childNodes && this.rootNode.childNodes.length > 0) {
                process.stderr.write(`[DEBUG] onRender: first child type: ${this.rootNode.childNodes[0]?.nodeName || 'unknown'}\n`);
            }
        }
        if (this.rootNode?.yogaNode) {
            process.stderr.write(`[DEBUG] onRender: yogaNode width: ${this.rootNode.yogaNode.getComputedWidth()}, height: ${this.rootNode.yogaNode.getComputedHeight()}\n`);
        }
        let B = this.renderer({
                terminalWidth: Q,
                terminalRows: A,
                isTTY: this.options.stdout.isTTY,
                ink2: this.options.ink2,
                prevScreen: this.prevFrame.screen
            });
        process.stderr.write(`[DEBUG] onRender: renderer returned, outputHeight: ${B.outputHeight}, rows: ${B.rows}\n`);
        let G = this.log.render(this.prevFrame, B);
        process.stderr.write(`[DEBUG] onRender: log.render returned ${G.length} operations\n`);
        this.prevFrame = B;
        for (let Z of G)
            if (Z.type === "clearTerminal") this.options.onFlicker?.(B.outputHeight, B.rows, this.options.ink2, Z.reason);
        process.stderr.write("[DEBUG] onRender: about to call Sl1 to write output\n");
        Sl1(this.terminal, xl1(G));
        process.stderr.write("[DEBUG] onRender: Sl1 completed\n");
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
        process.stderr.write("[DEBUG] VeA.render() called\n");
        process.stderr.write(`[DEBUG] VeA.render: isUnmounted: ${this.isUnmounted}\n`);
        // CRITICAL: Always ensure isUnmounted is false before rendering
        // If it's true, React will skip the work phase and not create instances
        if (this.isUnmounted) {
            process.stderr.write("[DEBUG] VeA.render: WARNING - isUnmounted is true! This will prevent React from creating instances. Resetting to false.\n");
            this.isUnmounted = false;
        }
        process.stderr.write(`[DEBUG] VeA.render: isUnmounted after check: ${this.isUnmounted}\n`);
        this.currentNode = A;
        process.stderr.write("[DEBUG] VeA.render: creating React element\n");
        process.stderr.write(`[DEBUG] VeA.render: KeA type: ${typeof KeA}, lWB.default type: ${typeof lWB.default}\n`);
        process.stderr.write(`[DEBUG] VeA.render: A (currentNode) type: ${typeof A}, is null: ${A === null}, is undefined: ${A === undefined}\n`);
        if (A) {
            let typeofStr = typeof A.$$typeof === 'symbol' ? 'Symbol' : String(A.$$typeof);
            process.stderr.write(`[DEBUG] VeA.render: A.$$typeof: ${typeofStr}, A.type: ${A.type?.name || A.type || 'unknown'}\n`);
        }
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
        let qTypeofStr = typeof Q.$$typeof === 'symbol' ? 'Symbol' : String(Q.$$typeof);
        process.stderr.write(`[DEBUG] VeA.render: React element created, type: ${Q.type?.name || Q.type || 'unknown'}, $$typeof: ${qTypeofStr}\n`);
        process.stderr.write(`[DEBUG] VeA.render: React element children count: ${Array.isArray(Q.props.children) ? Q.props.children.length : Q.props.children ? 1 : 0}\n`);
        process.stderr.write(`[DEBUG] VeA.render: isUnmounted before updateContainer: ${this.isUnmounted}\n`);
        process.stderr.write(`[DEBUG] VeA.render: container exists: ${!!this.container}, container.current: ${this.container?.current ? 'exists' : 'null'}\n`);
        process.stderr.write(`[DEBUG] VeA.render: React element type: ${Q.type?.name || Q.type}, element is null: ${Q === null}, element is undefined: ${Q === undefined}\n`);
        process.stderr.write(`[DEBUG] VeA.render: React element props.children exists: ${!!Q.props?.children}\n`);
        process.stderr.write("[DEBUG] VeA.render: calling Mi.updateContainer\n");
        try {
            // CRITICAL: Ensure isUnmounted is false before calling updateContainer
            // React might check this during the work phase
            if (this.isUnmounted) {
                process.stderr.write("[DEBUG] VeA.render: CRITICAL - isUnmounted is true before updateContainer! This will prevent React from processing the tree.\n");
                this.isUnmounted = false;
            }
            let updateResult = Mi.updateContainer(Q, this.container, null, rf);
            process.stderr.write(`[DEBUG] VeA.render: Mi.updateContainer returned: ${typeof updateResult}, value: ${updateResult}\n`);
            process.stderr.write(`[DEBUG] VeA.render: isUnmounted after updateContainer: ${this.isUnmounted}\n`);
            process.stderr.write("[DEBUG] VeA.render: Mi.updateContainer completed, flushing sync\n");
            Mi.flushSyncFromReconciler();
            process.stderr.write(`[DEBUG] VeA.render: isUnmounted after flushSync: ${this.isUnmounted}\n`);
            process.stderr.write("[DEBUG] VeA.render: flushSyncFromReconciler completed\n");
        } catch (error) {
            process.stderr.write(`[DEBUG] VeA.render: ERROR during updateContainer/flushSync: ${error.message}\n`);
            process.stderr.write(`[DEBUG] VeA.render: ERROR stack: ${error.stack}\n`);
            throw error;
        }
    }
    unmount(A) {
        process.stderr.write(`[DEBUG] unmount() called, isUnmounted: ${this.isUnmounted}, error: ${A instanceof Error ? A.message : 'none'}\n`);
        if (this.isUnmounted) {
            process.stderr.write("[DEBUG] unmount: already unmounted, returning\n");
            return;
        }
        process.stderr.write("[DEBUG] unmount: calling onRender, unsubscribeExit, etc.\n");
        if (this.onRender(), this.unsubscribeExit(), typeof this.restoreConsole === "function") this.restoreConsole();
        this.unsubscribeTTYHandlers?.();
        let Q = this.log.renderPreviousOutput_DEPRECATED(this.prevFrame);
        if (Sl1(this.terminal, xl1(Q)), this.isUnmounted = !0, this.scheduleRender.cancel?.(), Mi.updateContainer(null, this.container, null, rf), GT.delete(this.options.stdout), A instanceof Error) {
            process.stderr.write(`[DEBUG] unmount: rejecting exit promise with error\n`);
            this.rejectExitPromise(A);
        } else {
            process.stderr.write("[DEBUG] unmount: resolving exit promise\n");
            this.resolveExitPromise();
        }
        process.stderr.write("[DEBUG] unmount: completed\n");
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
        console.error("[DEBUG] patchConsole() called");
        if (this.options.debug) {
            console.error("[DEBUG] patchConsole: debug mode, returning early");
            return;
        }
        console.error("[DEBUG] patchConsole: about to call eYB()");
        console.error("[DEBUG] eYB type:", typeof eYB);
        if (typeof eYB === 'undefined') {
            console.error("[ERROR] eYB is undefined!");
            return () => {};
        }
        console.error("[DEBUG] patchConsole: calling eYB() now...");
        try {
        let result = eYB((A, Q) => {
            if (A === "stdout") k(`console.log: ${Q}`);
            if (A === "stderr") t(Error(`console.error: ${Q}`))
        });
        process.stderr.write("[DEBUG] patchConsole: eYB() completed, returning result\n");
        return result;
        } catch (error) {
            console.error("[DEBUG] patchConsole: eYB() threw error:", error);
            throw error;
        }
    }
}
