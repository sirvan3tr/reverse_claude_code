function ys({
    totalItems: A,
    maxVisible: Q = OG7,
    selectedIndex: B = 0
}) {
    let G = A > Q,
        Z = rL.useRef(0),
        Y = rL.useMemo(() => {
            if (!G) return 0;
            let L = Z.current;
            if (B < L) return Z.current = B, B;
            if (B >= L + Q) {
                let R = B - Q + 1;
                return Z.current = R, R
            }
            let N = Math.max(0, A - Q),
                M = Math.min(L, N);
            return Z.current = M, M
        }, [B, Q, G, A]),
        J = Y,
        X = Math.min(Y + Q, A),
        I = rL.useCallback((L) => {
            if (!G) return L;
            return L.slice(J, X)
        }, [G, J, X]),
        W = rL.useCallback((L) => {
            return J + L
        }, [J]),
        K = rL.useCallback((L) => {
            return L >= J && L < X
        }, [J, X]),
        V = rL.useCallback((L) => {}, []),
        H = rL.useCallback(() => {}, []),
        D = rL.useCallback(() => {}, []),
        F = rL.useCallback((L, N) => {
            let M = Math.max(0, Math.min(L, A - 1));
            N(M)
        }, [A]),
        E = rL.useCallback((L, N) => {
            return !1
        }, []),
        z = Math.max(1, Math.ceil(A / Q));
    return {
        currentPage: Math.floor(Y / Q),
        totalPages: z,
        startIndex: J,
        endIndex: X,
        needsPagination: G,
        pageSize: Q,
        getVisibleItems: I,
        toActualIndex: W,
        isOnCurrentPage: K,
        goToPage: V,
        nextPage: H,
        prevPage: D,
        handleSelectionChange: F,
        handlePageNavigation: E,
        scrollPosition: {
            current: B + 1,
            total: A,
            canScrollUp: Y > 0,
            canScrollDown: Y + Q < A
        }
    }
}
