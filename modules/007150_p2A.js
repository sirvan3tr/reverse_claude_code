function p2A(A, Q, B, G, Z) {
    let Y = B === "completed" ? `Agent "${Q}" completed.` : B === "failed" ? `Agent "${Q}" failed: ${G||"Unknown error"}` : `Agent "${Q}" was stopped.`,
        J = `<agent-notification>
<agent-id>${A}</agent-id>
<output-file>${Dw(A)}</output-file>
<status>${B}</status>
<summary>${Y}</summary>
Read the output file to retrieve the full result.
</agent-notification>`;
    N$({
        value: J,
        mode: "agent-notification"
    }, Z), UW(A, Z, (X) => ({
        ...X,
        notified: !0
    }))
}

