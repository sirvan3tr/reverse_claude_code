function GiQ() {
    let A = [{
        value: "sonnet",
        label: "Sonnet",
        description: "Balanced performance - best for most agents"
    }];
    if (UM()) A.push({
        value: "opus",
        label: "Opus",
        description: "Most capable for complex reasoning tasks"
    });
    return A.push({
        value: "haiku",
        label: "Haiku",
        description: "Fast and efficient for simple tasks"
    }, {
        value: "inherit",
        label: "Inherit from parent",
        description: "Use the same model as the main conversation"
    }), A
}

