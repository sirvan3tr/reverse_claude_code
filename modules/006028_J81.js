function J81(A, Q, B) {
    var G, Z;
    if (!A) throw Error(`${B} does not support task creation (required for ${Q})`);
    switch (Q) {
        case "sampling/createMessage":
            if (!((G = A.sampling) === null || G === void 0 ? void 0 : G.createMessage)) throw Error(`${B} does not support task creation for sampling/createMessage (required for ${Q})`);
            break;
        case "elicitation/create":
            if (!((Z = A.elicitation) === null || Z === void 0 ? void 0 : Z.create)) throw Error(`${B} does not support task creation for elicitation/create (required for ${Q})`);
            break;
        default:
            break
    }
}

