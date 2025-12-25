function CkA(A, Q) {
    if (A?.type === "tool_use" && A.name) {
        let B = Ir2(A.name, A.input, Q);
        if (B.isCollapsible) return {
            isSearch: B.isSearch,
            isRead: B.isRead
        }
    }
    return null
}

