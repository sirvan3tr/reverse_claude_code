function FJ0(A, Q, B, G, Z) {
    let Y = B === "completed" ? `completed${G!==void 0?` (exit code ${G})`:""}` : B === "failed" ? `failed${G!==void 0?` with exit code ${G}`:""}` : "was killed",
        J = `<bash-notification>
<shell-id>${A}</shell-id>
<output-file>${Dw(A)}</output-file>
<status>${B}</status>
<summary>Background command "${Q}" ${Y}.</summary>
Read the output file to retrieve the output.
</bash-notification>`;
    N$({
        value: J,
        mode: "bash-notification"
    }, Z), UW(A, Z, (X) => ({
        ...X,
        notified: !0
    }))
}

