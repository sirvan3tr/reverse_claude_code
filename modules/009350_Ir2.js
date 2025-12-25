function Ir2(A, Q, B) {
    let G = HA1(B, A);
    if (!G?.isSearchOrReadCommand) return {
        isCollapsible: !1,
        isSearch: !1,
        isRead: !1
    };
    let Z = G.isSearchOrReadCommand(Q);
    return {
        isCollapsible: Z.isSearch || Z.isRead,
        isSearch: Z.isSearch,
        isRead: Z.isRead
    }
}

