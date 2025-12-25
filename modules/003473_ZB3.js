function ZB3() {
    let A = process.platform,
        Q = {
            darwin: "No image found in clipboard. Use Cmd + Ctrl + Shift + 4 to copy a screenshot to clipboard.",
            win32: "No image found in clipboard. Use Print Screen to copy a screenshot to clipboard.",
            linux: "No image found in clipboard. Use appropriate screenshot tool to copy a screenshot to clipboard."
        };
    return Q[A] || Q.linux
}

