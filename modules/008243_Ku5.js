function Ku5(A) {
    if (typeof A.message.content === "string") return A.message.content;
    return A.message.content.map((Q) => Q.type === "text" ? Q.text : "").join("")
}

