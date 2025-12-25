function vv2(A) {
    yv2.useEffect(() => {
        if (!A.length) return;
        let Q = jw(A);
        if (Q) Q.client.setNotificationHandler($u5, async (B) => {
            let {
                eventName: G,
                eventData: Z
            } = B.params;
            n(`tengu_ide_${G}`, Z)
        })
    }, [A])
}
