function l8() {
    let [A, Q] = LQ(), B = NFA.useCallback(() => {
        Q((Y) => {
            let J = $J7(Y.notifications.queue);
            if (Y.notifications.current !== null || !J) return Y;
            return sb = setTimeout(() => {
                sb = null, Q((X) => {
                    if (X.notifications.current?.key !== J.key) return X;
                    return {
                        ...X,
                        notifications: {
                            queue: X.notifications.queue,
                            current: null
                        }
                    }
                }), B()
            }, J.timeoutMs ?? pW9), {
                ...Y,
                notifications: {
                    queue: Y.notifications.queue.filter((X) => X !== J),
                    current: J
                }
            }
        })
    }, [Q]), G = NFA.useCallback((Y) => {
        if (Y.priority === "immediate") {
            if (sb) clearTimeout(sb), sb = null;
            sb = setTimeout(() => {
                sb = null, Q((J) => {
                    if (J.notifications.current?.key !== Y.key) return J;
                    return {
                        ...J,
                        notifications: {
                            queue: J.notifications.queue.filter((X) => !Y.invalidates?.includes(X.key)),
                            current: null
                        }
                    }
                }), B()
            }, Y.timeoutMs ?? pW9), Q((J) => ({
                ...J,
                notifications: {
                    current: Y,
                    queue: [...J.notifications.current ? [J.notifications.current] : [], ...J.notifications.queue].filter((X) => X.priority !== "immediate" && !Y.invalidates?.includes(X.key))
                }
            }));
            return
        }
        Q((J) => {
            if (Y.priority === "immediate") return J;
            let I = !new Set(J.notifications.queue.map((W) => W.key)).has(Y.key) && J.notifications.current?.key !== Y.key;
            return {
                ...J,
                notifications: {
                    current: J.notifications.current,
                    queue: I ? [...J.notifications.queue.filter((W) => W.priority !== "immediate" && !Y.invalidates?.includes(W.key)), Y] : J.notifications.queue
                }
            }
        }), B()
    }, [Q, B]), Z = NFA.useCallback((Y) => {
        Q((J) => {
            let X = J.notifications.current?.key === Y,
                I = J.notifications.queue.some((W) => W.key === Y);
            if (!X && !I) return J;
            if (X && sb) clearTimeout(sb), sb = null;
            return {
                ...J,
                notifications: {
                    current: X ? null : J.notifications.current,
                    queue: J.notifications.queue.filter((W) => W.key !== Y)
                }
            }
        }), B()
    }, [Q, B]);
    return NFA.useEffect(() => {
        if (A.notifications.queue.length > 0) B()
    }, []), {
        addNotification: G,
        removeNotification: Z
    }
}

