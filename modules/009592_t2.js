function _t2() {
    Rt2.useEffect(() => {
        let A = Math.round(process.uptime() * 1000);
        n("tengu_timer", {
            event: "startup",
            durationMs: A
        })
    }, [])
}
