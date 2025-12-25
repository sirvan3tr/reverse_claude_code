function _V0() {
    let [A, Q] = hY1.useState(null);
    return hY1.useEffect(() => {
        let B = !0;
        if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) return;
        let G = async () => {
            if (!B) return;
            let Y = await RP5();
            if (B) Q(Y)
        };
        G();
        let Z = setInterval(G, _P5);
        return () => {
            B = !1, clearInterval(Z)
        }
    }, []), {
        isConnected: A
    }
}
