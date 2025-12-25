var TCA = U((K7Q) => {
    Object.defineProperty(K7Q, "__esModule", {
        value: !0
    });
    var jCA = aq(),
        A$4 = () => {
            let A = jCA.WINDOW.performance.timing,
                Q = jCA.WINDOW.performance.navigation.type,
                B = {
                    entryType: "navigation",
                    startTime: 0,
                    type: Q == 2 ? "back_forward" : Q === 1 ? "reload" : "navigate"
                };
            for (let G in A)
                if (G !== "navigationStart" && G !== "toJSON") B[G] = Math.max(A[G] - A.navigationStart, 0);
            return B
        },
        Q$4 = () => {
            if (jCA.WINDOW.__WEB_VITALS_POLYFILL__) return jCA.WINDOW.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || A$4());
            else return jCA.WINDOW.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]
        };
    K7Q.getNavigationEntry = Q$4
});
