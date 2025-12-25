function gYB(A) {
    return {
        get status() {
            return "killed"
        },
        background: () => null,
        kill: () => {},
        result: Promise.resolve({
            code: 145,
            stdout: "",
            stderr: "Command aborted before execution",
            interrupted: !0,
            backgroundTaskId: A
        })
    }
}
