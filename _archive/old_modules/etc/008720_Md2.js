async function Md2(A, Q, B, G, Z = []) {
    if (!Y4A(A, B)) throw new gx(`Unknown command: ${A}`);
    let Y = wS(A, B);
    if (Y.type !== "prompt") throw Error(`Unexpected ${Y.type} command. Expected 'prompt' command. Use /${A} directly in the main conversation.`);
    return Rd2(Y, Q, G, [], Z)
}
