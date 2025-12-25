var Q0 = O(() => {
    e2();
    b_0();
    HQ();
    AB();
    o0();
    YK();
    S8A = W0(() => {
        return F0(process.env.DEBUG) || F0(process.env.DEBUG_SDK) || process.argv.includes("--debug") || process.argv.includes("-d") || Lx() || process.argv.some((A) => A.startsWith("--debug="))
    }), jw9 = W0(() => {
        let A = process.argv.find((B) => B.startsWith("--debug="));
        if (!A) return null;
        let Q = A.substring(8);
        return v_0(Q)
    }), Lx = W0(() => {
        return process.argv.includes("--debug-to-stderr") || process.argv.includes("-d2e")
    });
    Sw9 = W0(() => {
        if (process.argv[2] === "--ripgrep") return;
        try {
            let A = dt(),
                Q = GE1(A),
                B = DP0(Q, "latest");
            if (!jA().existsSync(Q)) jA().mkdirSync(Q);
            if (jA().existsSync(B)) try {
                jA().unlinkSync(B)
            } catch {}
            jA().symlinkSync(A, B)
        } catch {}
    })
});

