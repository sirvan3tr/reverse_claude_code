async function uuB(A, {
    humanReadableOutput: Q = !0,
    signal: B
} = {}) {
    if (nj3.platform !== "darwin") throw Error("macOS only");
    let G = Q ? [] : ["-ss"],
        Z = {};
    if (B) Z.signal = B;
    let {
        stdout: Y
    } = await rj3("osascript", ["-e", A, G], Z);
    return Y.trim()
}
