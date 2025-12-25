function yJ7() {
    try {
        if (jA().existsSync(W6A())) {
            if (jA().readFileSync(W6A(), {
                    encoding: "utf8"
                }) === `${process.pid}`) jA().unlinkSync(W6A())
        }
    } catch (A) {
        t(A)
    }
}
