function UsQ() {
    if (process.platform === "darwin") {
        let A = tc();
        xZ(`security delete-generic-password -a $USER -s "${A}"`)
    }
}

