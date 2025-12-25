function n00(A) {
    if (F0(process.env.CLAUDE_CODE_DISABLE_TERMINAL_TITLE)) return;
    if (process.platform === "win32") process.title = A ? `✳ ${A}` : A;
    else process.stdout.write(`\x1B]0;${A?`✳ ${A}`:""}\x07`)
}
