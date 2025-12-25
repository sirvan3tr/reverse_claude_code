async function Om5(A) {
    if (!A.includes(">")) return A;
    return (await bX1.parse(A))?.withoutOutputRedirections() ?? A
}
