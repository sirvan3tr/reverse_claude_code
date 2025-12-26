async function CT2(A, Q, B) {
    if (F0(process.env.DISABLE_COMPACT)) return {
        wasCompacted: !1
    };
    if (!await Sy5(A, B)) return {
        wasCompacted: !1
    };
    let Z = await TJ1(A, Q.agentId, zT2());
    if (Z) return {
        wasCompacted: !0,
        compactionResult: Z
    };
    try {
        let Y = await NJ1(A, Q, !0, void 0, !0);
        return $HA(void 0), {
            wasCompacted: !0,
            compactionResult: Y
        }
    } catch (Y) {
        if (!lzA(Y, JyA)) t(Y instanceof Error ? Y : Error(String(Y)));
        return {
            wasCompacted: !1
        }
    }
}
