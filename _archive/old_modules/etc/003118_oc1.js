var oc1 = O(() => {
    WJB();
    c1A();
    qtA();
    BXB();
    VIB = l(IJB(), 1);
    if (process.env.DEV === "true") try {
        Promise.resolve().then(() => IIB())
    } catch (A) {
        if (A.code === "ERR_MODULE_NOT_FOUND") console.warn(`
The environment variable DEV is set to true, so Ink tried to import \`react-devtools-core\`,
but this failed as it was not installed. Debugging with React Devtools requires it.

To install use this command:

$ npm install --save-dev react-devtools-core
				`.trim() + `
`);
        else throw A
    }
    nc1 = Ic1, Mi = VIB.default({
        getRootHostContext: () => {
            process.stderr.write("[DEBUG] getRootHostContext called\n");
            return {
                isInsideText: !1
            };
        },
        prepareForCommit: () => {
            process.stderr.write("[DEBUG] prepareForCommit called\n");
            return null;
        },
        preparePortalMount: () => null,
        clearContainer: () => !1,
        resetAfterCommit(A) {
            process.stderr.write(`[DEBUG] resetAfterCommit called, nodeName: ${A.nodeName || 'unknown'}, isStaticDirty: ${A.isStaticDirty}\n`);
            if (A._veAInstance) {
                process.stderr.write(`[DEBUG] resetAfterCommit: VeA instance found, isUnmounted: ${A._veAInstance.isUnmounted}\n`);
            }
            if (typeof A.onComputeLayout === "function") {
                process.stderr.write("[DEBUG] resetAfterCommit: calling onComputeLayout\n");
                A.onComputeLayout();
            }
            if (A.isStaticDirty) {
                process.stderr.write("[DEBUG] resetAfterCommit: isStaticDirty is true, calling onImmediateRender\n");
                if (A.isStaticDirty = !1, typeof A.onImmediateRender === "function") A.onImmediateRender();
                return
            }
            process.stderr.write("[DEBUG] resetAfterCommit: calling onRender\n");
            A.onRender?.()
        },
        getChildHostContext(A, Q) {
            process.stderr.write(`[DEBUG] getChildHostContext called, parent.isInsideText: ${A.isInsideText}, childType: ${Q}\n`);
            let B = A.isInsideText,
                G = Q === "ink-text" || Q === "ink-virtual-text" || Q === "ink-link";
            if (B === G) return A;
            return {
                isInsideText: G
            }
        },
        shouldSetTextContent: () => !1,
        createInstance(A, Q, B, G) {
            process.stderr.write(`[DEBUG] createInstance called: ${A}, props keys: ${Object.keys(Q || {}).join(',')}, isInsideText: ${G.isInsideText}\n`);
            if (G.isInsideText && A === "ink-box") throw Error("<Box> can't be nested inside <Text> component");
            let Z = A === "ink-text" && G.isInsideText ? "ink-virtual-text" : A,
                Y = UtA(Z);
            process.stderr.write(`[DEBUG] createInstance: created node ${Y.nodeName}, will be added to parent\n`);
            for (let [J, X] of Object.entries(Q)) {
                if (J === "children") continue;
                if (J === "style") {
                    if (Tc1(Y, X), Y.yogaNode) Pc1(Y.yogaNode, X);
                    continue
                }
                if (J === "textStyles") {
                    Y.textStyles = X;
                    continue
                }
                if (J === "internal_static") {
                    Y.internal_static = !0;
                    continue
                }
                jc1(Y, J, X)
            }
            return Y
        },
        createTextInstance(A, Q, B) {
            process.stderr.write(`[DEBUG] createTextInstance called: "${A}", isInsideText: ${B.isInsideText}\n`);
            if (!B.isInsideText) throw Error(`Text string "${A}" must be rendered inside <Text> component`);
            let result = QXB(A);
            process.stderr.write(`[DEBUG] createTextInstance: created text node\n`);
            return result;
        },
        resetTextContent() {},
        hideTextInstance(A) {
            MNA(A, "")
        },
        unhideTextInstance(A, Q) {
            MNA(A, Q)
        },
        getPublicInstance: (A) => A,
        hideInstance(A) {
            A.yogaNode?.setDisplay(ej.None)
        },
        unhideInstance(A) {
            A.yogaNode?.setDisplay(ej.Flex)
        },
        appendInitialChild: wtA,
        appendChild(A, Q) {
            if (wtA(A, Q), Q.internal_static) {
                let B = ic1(A);
                B.isStaticDirty = !0, B.staticNode = Q
            }
        },
        insertBefore(A, Q, B) {
            if (_c1(A, Q, B), Q.internal_static) {
                let G = ic1(A);
                G.isStaticDirty = !0, G.staticNode = Q
            }
        },
        finalizeInitialChildren() {
            return !1
        },
        isPrimaryRenderer: !0,
        supportsMutation: !0,
        supportsPersistence: !1,
        supportsHydration: !1,
        scheduleTimeout: setTimeout,
        cancelTimeout: clearTimeout,
        noTimeout: -1,
        getCurrentUpdatePriority: () => nc1,
        beforeActiveInstanceBlur() {},
        afterActiveInstanceBlur() {},
        detachDeletedInstance() {},
        getInstanceFromNode: () => null,
        prepareScopeUpdate() {},
        getInstanceFromScope: () => null,
        appendChildToContainer(A, Q) {
            process.stderr.write(`[DEBUG] appendChildToContainer called, container: ${A.nodeName || 'container'}, child: ${Q.nodeName || Q.nodeValue || 'unknown'}\n`);
            wtA(A, Q);
            let B = ac1(Q);
            if (B) A.isStaticDirty = !0, A.staticNode = B;
            process.stderr.write(`[DEBUG] appendChildToContainer completed, container.childNodes.length: ${A.childNodes?.length || 0}\n`);
        },
        insertInContainerBefore(A, Q, B) {
            _c1(A, Q, B);
            let G = ac1(Q);
            if (G) A.isStaticDirty = !0, A.staticNode = G
        },
        removeChildFromContainer(A, Q) {
            ONA(A, Q), KIB(Q)
        },
        commitUpdate(A, Q, B, G) {
            if (A.internal_static) {
                let J = ic1(A);
                J.isStaticDirty = !0
            }
            let Z = WIB(B, G),
                Y = WIB(B.style, G.style);
            if (Z)
                for (let [J, X] of Object.entries(Z)) {
                    if (J === "style") {
                        Tc1(A, X);
                        continue
                    }
                    if (J === "textStyles") {
                        A.textStyles = X, Lg(A);
                        continue
                    }
                    if (J === "internal_static") {
                        A.internal_static = !0;
                        continue
                    }
                    jc1(A, J, X)
                }
            if (Y && A.yogaNode) Pc1(A.yogaNode, Y)
        },
        commitTextUpdate(A, Q, B) {
            MNA(A, B)
        },
        removeChild(A, Q) {
            ONA(A, Q), KIB(Q)
        },
        maySuspendCommit() {
            return !1
        },
        preloadInstance() {
            return !0
        },
        startSuspendingCommit() {},
        suspendInstance() {},
        waitForCommitToBeReady() {
            return null
        },
        NotPendingTransition: null,
        HostTransitionContext: {
            $$typeof: Symbol.for("react.context"),
            _currentValue: null
        },
        setCurrentUpdatePriority(A) {
            nc1 = A
        },
        resolveUpdatePriority() {
            return nc1
        },
        resetFormInstance() {},
        requestPostPaintCallback() {},
        shouldAttemptEagerTransition() {
            return !1
        },
        trackSchedulerEvent() {},
        resolveEventType() {
            return null
        },
        resolveEventTimeStamp() {
            return -1.1
        }
    })
});
