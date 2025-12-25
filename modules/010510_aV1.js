function aV1(A) {
    if (typeof A === "string") return [{
        type: "text",
        text: A
    }];
    return A
}

