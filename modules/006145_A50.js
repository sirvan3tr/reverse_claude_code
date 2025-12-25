function A50() {
    if (kQ() === "linux") return {
        ...process.env,
        DISPLAY: ""
    };
    return
}

