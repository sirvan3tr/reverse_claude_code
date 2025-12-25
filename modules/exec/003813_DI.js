var DI = O(() => {
    GzB();
    G3();
    DB();
    qX();
    o0();
    Q0();
    D0A();
    KzA();
    wV();
    yx();
    Nn1 = W0(() => {
        let {
            rgPath: A,
            rgArgs: Q
        } = _3A();
        return pJ.checkDependencies({
            command: A,
            args: Q
        })
    }), KzB = W0((A) => {
        return A?.sandbox?.enabled ?? !1
    });
    VzB = W0((A) => {
        return A?.sandbox?.autoAllowBashIfSandboxed ?? !0
    });
    HzB = W0((A) => {
        return A?.sandbox?.allowUnsandboxedCommands ?? !0
    });
    _B = {
        initialize: Q63,
        isSandboxingEnabled: iA1,
        isAutoAllowBashIfSandboxedEnabled: a43,
        areUnsandboxedCommandsAllowed: o43,
        areSandboxSettingsLockedByPolicy: s43,
        setSandboxSettings: t43,
        getExcludedCommands: e43,
        wrapWithSandbox: A63,
        refreshConfig: B63,
        reset: G63,
        checkDependencies: Nn1,
        getFsReadConfig: pJ.getFsReadConfig,
        getFsWriteConfig: pJ.getFsWriteConfig,
        getNetworkRestrictionConfig: pJ.getNetworkRestrictionConfig,
        getIgnoreViolations: pJ.getIgnoreViolations,
        getLinuxGlobPatternWarnings: r43,
        isSupportedPlatform: pJ.isSupportedPlatform,
        getAllowUnixSockets: pJ.getAllowUnixSockets,
        getAllowLocalBinding: pJ.getAllowLocalBinding,
        getEnableWeakerNestedSandbox: pJ.getEnableWeakerNestedSandbox,
        getProxyPort: pJ.getProxyPort,
        getSocksProxyPort: pJ.getSocksProxyPort,
        getLinuxHttpSocketPath: pJ.getLinuxHttpSocketPath,
        getLinuxSocksSocketPath: pJ.getLinuxSocksSocketPath,
        waitForNetworkInitialization: pJ.waitForNetworkInitialization,
        getSandboxViolationStore: pJ.getSandboxViolationStore,
        annotateStderrWithSandboxFailures: pJ.annotateStderrWithSandboxFailures
    }
});

