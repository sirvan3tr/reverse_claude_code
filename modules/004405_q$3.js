async function q$3(A, Q) {
    let B = Q.headers.get("Content-Type");
    if (B && !B.startsWith("multipart/form-data")) return;
    Q.headers.set("Content-Type", B !== null && B !== void 0 ? B : "multipart/form-data");
    let G = [];
    for (let [Z, Y] of Object.entries(A))
        for (let J of Array.isArray(Y) ? Y : [Y])
            if (typeof J === "string") G.push({
                headers: fv({
                    "Content-Disposition": `form-data; name="${Z}"`
                }),
                body: gv(J, "utf-8")
            });
            else if (J === void 0 || J === null || typeof J !== "object") throw Error(`Unexpected value for key ${Z}: ${J}. Value should be serialized to string first.`);
    else {
        let X = J.name || "blob",
            I = fv();
        I.set("Content-Disposition", `form-data; name="${Z}"; filename="${X}"`), I.set("Content-Type", J.type || "application/octet-stream"), G.push({
            headers: I,
            body: J
        })
    }
    Q.multipartBody = {
        parts: G
    }
}
