function xJ7() {
    try {
        if (!jA().existsSync(vQ())) jA().mkdirSync(vQ());
        if (jA().existsSync(W6A())) {
            let A = jA().statSync(W6A());
            if (Date.now() - A.mtimeMs < SJ7) return !1;
            try {
                jA().unlinkSync(W6A())
            } catch (B) {
                return t(B), !1
            }
        }
        return jA().writeFileSync(W6A(), `${process.pid}`, {
            encoding: "utf8",
            flush: !1
        }), !0
    } catch (A) {
        return t(A), !1
    }
}

