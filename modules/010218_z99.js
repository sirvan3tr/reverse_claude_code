function z99() {
    let {
        addNotification: A
    } = l8();
    E99.useEffect(() => {
        if (b1().subscriptionNoticeCount ?? 0 >= HB7) return;
        DB7().then((Q) => {
            if (Q === null) return;
            d0((B) => ({
                ...B,
                subscriptionNoticeCount: (B.subscriptionNoticeCount ?? 0) + 1
            })), n("tengu_switch_to_subscription_notice_shown", {}), A({
                key: "switch-to-subscription",
                jsx: YbA.createElement(C, {
                    color: "suggestion"
                }, "Use your existing Claude ", Q, " plan with Claude Code", YbA.createElement(C, {
                    color: "text",
                    dimColor: !0
                }, " ", "· /login to activate")),
                priority: "low"
            })
        })
    }, [A])
}
