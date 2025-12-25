function WH0({
    message: A,
    title: Q
}) {
    let B = Q ? `${Q}:
${A}` : A;
    try {
        process.stdout.write(`\x1B]9;

${B}\x07`)
    } catch {}
}

