function xt2(A) {
    let [Q, B] = LQ();
    x1((G, Z) => {
        if (Z.ctrl && G === "t") n("tengu_toggle_todos", {
            is_expanded: Q.showExpandedTodos,
            has_todos: A && A.length > 0
        }), B((Y) => ({
            ...Y,
            showExpandedTodos: !Y.showExpandedTodos
        }))
    })
}
