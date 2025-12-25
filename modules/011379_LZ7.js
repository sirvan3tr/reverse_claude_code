function LZ7({
    onDone: A
}) {
    let [{
        mainLoopModel: Q,
        mainLoopModelForSession: B
    }] = LQ(), G = Q ?? Xi().label;
    if (B) A(`Current model: ${V1.bold(ly(B))} (session override from plan mode)
Base model: ${G}`);
    else A(`Current model: ${G}`);
    return null
}
