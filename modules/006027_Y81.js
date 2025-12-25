function Y81(A, Q, B) {
    var G;
    if (!A) throw Error(`${B} does not support task creation (required for ${Q})`);
    switch (Q) {
        case "tools/call":
            if (!((G = A.tools) === null || G === void 0 ? void 0 : G.call)) throw Error(`${B} does not support task creation for tools/call (required for ${Q})`);
            break;
        default:
            break
    }
}

