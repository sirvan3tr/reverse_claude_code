function b1() {
    try {
        let A = null;
        try {
            A = jA().statSync(lD())
        } catch {}
        if (Qp.config && A) {
            if (A.mtimeMs <= Qp.mtime) return FfA++, Qp.config
        }
        CD1++;
        let Q = OM0(ds(lD(), RL));
        if (A) Qp = {
            config: Q,
            mtime: A.mtimeMs
        }, H6A = {
            mtime: A.mtimeMs,
            size: A.size
        };
        else Qp = {
            config: Q,
            mtime: Date.now()
        }, H6A = null;
        return OM0(Q)
    } catch {
        return OM0(ds(lD(), RL))
    }
}

