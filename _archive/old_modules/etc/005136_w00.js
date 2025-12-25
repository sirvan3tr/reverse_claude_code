async function w00() {
    if (U00.platform === "darwin") {
        let A = await E00();
        return {
            name: await z00(A),
            id: A
        }
    }
    if (U00.platform === "linux") {
        let {
            stdout: A
        } = await GT3("xdg-mime", ["query", "default", "x-scheme-handler/http"]), Q = A.trim();
        return {
            name: ZT3(Q.replace(/.desktop$/, "").replace("-", " ")),
            id: Q
        }
    }
    if (U00.platform === "win32") return $00();
    throw Error("Only macOS, Linux, and Windows are supported")
}
