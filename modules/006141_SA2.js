async function SA2(A) {
    await A.notification({
        method: "ide_connected",
        params: {
            pid: process.pid
        }
    })
}

