function Qj2({
    message: A,
    title: Q
}) {
    try {
        let B = Math.floor(Math.random() * 1e4);
        process.stdout.write(`\x1B]99;i=${B}:d=0:p=title;${Q||"Claude Code"}\x1B\\`), process.stdout.write(`\x1B]99;i=${B}:p=body;${A}\x1B\\`), process.stdout.write(`\x1B]99;i=${B}:d=1:a=focus;\x1B\\`)
    } catch {}
}

