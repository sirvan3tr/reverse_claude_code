function b$0(A) {
    let [Q] = A2(), {
        isFocused: B,
        filterFocusSequences: G
    } = Mv(), Z = Vl2({
        value: A.value,
        onChange: A.onChange,
        onSubmit: A.onSubmit,
        onExit: A.onExit,
        onExitMessage: A.onExitMessage,
        onHistoryReset: A.onHistoryReset,
        onHistoryUp: A.onHistoryUp,
        onHistoryDown: A.onHistoryDown,
        focus: A.focus,
        mask: A.mask,
        multiline: A.multiline,
        cursorChar: A.showCursor ? " " : "",
        highlightPastedText: A.highlightPastedText,
        invert: B ? V1.inverse : (X) => X,
        themeText: sQ("text", Q),
        columns: A.columns,
        onImagePaste: A.onImagePaste,
        disableCursorMovementForUpDownKeys: A.disableCursorMovementForUpDownKeys,
        externalOffset: A.cursorOffset,
        onOffsetChange: A.onChangeCursorOffset,
        onModeChange: A.onModeChange,
        isMessageLoading: A.isLoading,
        onUndo: A.onUndo,
        inputFilter: G
    }), {
        mode: Y,
        setMode: J
    } = Z;
    return nW1.default.useEffect(() => {
        if (A.initialMode && A.initialMode !== Y) J(A.initialMode)
    }, [A.initialMode, Y, J]), nW1.default.createElement(T, {
        flexDirection: "column"
    }, nW1.default.createElement(iW1, {
        inputState: Z,
        terminalFocus: B,
        highlights: A.highlights,
        ...A
    }))
}
