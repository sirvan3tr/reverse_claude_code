var fY2, NI5 = "Codebase and user instructions are shown below. Be sure to adhere to these instructions. IMPORTANT: These instructions OVERRIDE any default behavior and you MUST follow them exactly as written.",
    km = 40000,
    cKA = 3000,
    MI5 = 5,
    xV, JJ0 = () => {
        let A = xV(),
            Q = [];
        for (let B of A)
            if (B.content) {
                let G = B.type === "Project" ? " (project instructions, checked into the codebase)" : B.type === "Local" ? " (user's private project instructions, not checked in)" : " (user's private global instructions for all projects)";
                Q.push(`Contents of ${B.path}${G}:

${B.content}`)
            } if (Q.length === 0) return "";
        return `${NI5}

${Q.join(`

`)}`
    };
