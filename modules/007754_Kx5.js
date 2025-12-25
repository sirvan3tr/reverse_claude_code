function Kx5(A, Q, B, G) {
    let Y = `<task-notification>
<task-id>${A}</task-id>
<task-type>remote_agent</task-type>
<status>${B}</status>
<summary>Remote task "${Q}" ${B==="completed"?"completed successfully":B==="failed"?"failed":"was killed"}.</summary>
Use TaskOutputTool with task_id="${A}" to retrieve the output.
</task-notification>`;
    N$({
        value: Y,
        mode: "agent-notification"
    }, G), UW(A, G, (J) => ({
        ...J,
        notified: !0
    }))
}

