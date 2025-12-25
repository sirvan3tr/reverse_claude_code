function r63(A) {
    let Q = [];
    if (A.cellType !== "code") Q.push(`<cell_type>${A.cellType}</cell_type>`);
    if (A.language !== "python" && A.cellType === "code") Q.push(`<language>${A.language}</language>`);
    return {
        text: `<cell id="${A.cell_id}">${Q.join("")}${A.source}</cell id="${A.cell_id}">`,
        type: "text"
    }
}

