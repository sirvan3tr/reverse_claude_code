function vs2({
    task: A
}) {
    switch (A.type) {
        case "local_bash":
            return gL.createElement(C, null, r5(A.command, 40, !0), " ", gL.createElement(xs2, {
                shell: A
            }));
        case "remote_agent":
            return gL.createElement(C, null, r5(A.title, 40, !0), " ", gL.createElement(eW1, {
                session: A
            }));
        case "local_agent":
            return gL.createElement(C, null, r5(A.description, 40, !0), " ", gL.createElement(C, {
                dimColor: !0
            }, "(", A.status, A.status === "completed" && !A.notified && ", unread", ")"))
    }
}
