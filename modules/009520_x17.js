function x17(A) {
    switch (A.type) {
        case "local_bash":
            return {
                id: A.id, type: "local_bash", label: A.command, status: A.status, task: A
            };
        case "remote_agent":
            return {
                id: A.id, type: "remote_agent", label: A.title, status: A.status, task: A
            };
        case "local_agent":
            return {
                id: A.id, type: "local_agent", label: A.description, status: A.status, task: A
            }
    }
}

