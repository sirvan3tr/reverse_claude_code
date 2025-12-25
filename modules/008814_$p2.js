function $p2(A, Q) {
    let B = jA();
    if (!B.existsSync(Mb(Q))) B.mkdirSync(Mb(Q));
    let G = `${Q}.tmp.${process.pid}.${Date.now()}`;
    try {
        B.copyFileSync(A, G), Qo5(G, 493), B.renameSync(G, Q), k(`Atomically installed binary to ${Q}`)
    } catch (Z) {
        try {
            if (B.existsSync(G)) B.unlinkSync(G)
        } catch {}
        throw Z
    }
}

