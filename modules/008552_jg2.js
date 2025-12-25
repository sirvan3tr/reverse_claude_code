function jg2({
    url: A,
    prompt: Q
}, {
    verbose: B
}) {
    if (!A) return null;
    if (B) return `url: "${A}"${B&&Q?`, prompt: "${Q}"`:""}`;
    return A
}

