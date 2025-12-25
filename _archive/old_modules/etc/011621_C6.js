function C6(A) {
    let [Q] = A2(), {
        isFocused: B,
        filterFocusSequences: G
    } = Mv(), Z = lW1({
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
        invert: B ? V1.inverse : (Y) => Y,
        themeText: sQ("text", Q),
        columns: A.columns,
        onImagePaste: A.onImagePaste,
        disableCursorMovementForUpDownKeys: A.disableCursorMovementForUpDownKeys,
        externalOffset: A.cursorOffset,
        onOffsetChange: A.onChangeCursorOffset,
        inputFilter: G
    });
    return iW9.default.createElement(iW1, {
        inputState: Z,
        terminalFocus: B,
        highlights: A.highlights,
        ...A
    })
}
