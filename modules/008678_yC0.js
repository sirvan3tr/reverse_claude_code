function yC0(A) {
    let Q = jA(),
        B = GT.get(process.stdout);
    if (!B) throw Error("Ink instance not found - cannot pause rendering");
    let G = Md();
    if (!G) return null;
    if (!Q.existsSync(A)) return null;
    let Z = !wa5(G);
    try {
        if (B.pause(), B.suspendStdin(), Z) process.stdout.write("\x1B[?1049h\x1B[?1004l\x1B[0m\x1B[?25h\x1B[2J\x1B[H");
        let Y = $a5[G] ?? G;
        return Ca5(`${Y} "${A}"`, {
            stdio: "inherit"
        }), Q.readFileSync(A, {
            encoding: "utf-8"
        })
    } catch (Y) {
        return null
    } finally {
        if (Z) process.stdout.write("\x1B[?1049l\x1B[?1004h\x1B[?25l");
        B.resumeStdin(), B.resume()
    }
}

