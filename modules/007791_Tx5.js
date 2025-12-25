function Tx5(A) {
    let Q = A.criticalSystemReminder_EXPERIMENTAL;
    if (!Q) return [];
    return [{
        type: "critical_system_reminder",
        content: Q
    }]
}

