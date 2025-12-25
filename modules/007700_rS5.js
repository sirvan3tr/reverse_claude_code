function rS5({
    message: A,
    title: Q
}) {
    try {
        let B = Q || "Claude Code";
        process.stdout.write(`\x1B]777;notify;${B};${A}\x07`)
    } catch {}
}

