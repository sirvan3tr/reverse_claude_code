function EFA({
    instructions: A = "Press ↑↓ to navigate · Enter to select · Esc to go back"
}) {
    let Q = xQ();
    return rbA.createElement(T, {
        marginLeft: 3
    }, rbA.createElement(C, {
        dimColor: !0
    }, Q.pending ? `Press ${Q.keyName} again to exit` : A))
}
