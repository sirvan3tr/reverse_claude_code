function Vw0({
    input: A,
    progress: Q,
    verbose: B
}) {
    return iK1.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, iK1.default.createElement(HK1, {
        addMargin: !1,
        param: {
            text: `<bash-input>${A}</bash-input>`,
            type: "text"
        }
    }), Q ? iK1.default.createElement(lK1, {
        fullOutput: Q.fullOutput,
        output: Q.output,
        elapsedTimeSeconds: Q.elapsedTimeSeconds,
        totalLines: Q.totalLines,
        verbose: B
    }) : M9.renderToolUseProgressMessage([], {
        verbose: B,
        tools: [],
        terminalSize: void 0
    }))
}
