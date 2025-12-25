async function PG7() {
    k(`Fetching install counts from ${qX9}`);
    let A = await SQ.get(qX9, {
        timeout: 1e4
    });
    if (!A.data?.plugins || !Array.isArray(A.data.plugins)) throw Error("Invalid response format from install counts API");
    return A.data.plugins
}
