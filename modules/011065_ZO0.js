function ZO0(A) {
    let Q = cbA(A, "player.js");
    if (!lbA(Q)) return {
        success: !1,
        message: "Player script not found. The player.js file is missing from the thinkback skill."
    };
    let B = GT.get(process.stdout);
    if (!B) return {
        success: !1,
        message: "Failed to access terminal instance"
    };
    try {
        B.pause(), B.suspendStdin(), process.stdout.write("\x1B[?1049h\x1B[?1004l\x1B[0m\x1B[?25l\x1B[2J\x1B[H"), c77("node", [Q], {
            stdio: "inherit",
            cwd: A
        })
    } catch {} finally {
        process.stdout.write("\x1B[?1049l\x1B[?1004h\x1B[?25l"), B.resumeStdin(), B.resume()
    }
    let G = cbA(A, "year_in_review.html");
    if (lbA(G)) {
        let Z = kQ();
        WQ(Z === "macos" ? "open" : Z === "windows" ? "start" : "xdg-open", [G])
    }
    return {
        success: !0,
        message: "Year in review animation complete!"
    }
}

