function kd2(A, Q) {
    let B = A.message.content.find((G) => G.type === "tool_use" && G.name === Q);
    return B && B.type === "tool_use" ? B.id : void 0
}

