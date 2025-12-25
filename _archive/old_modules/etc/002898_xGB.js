var xGB = U((PGB) => {
    Object.defineProperty(PGB, "__esModule", {
        value: !0
    });
    PGB.getMachineId = void 0;
    var nn8 = LA("fs"),
        an8 = gsA(),
        TGB = y9();
    async function on8() {
        try {
            return (await nn8.promises.readFile("/etc/hostid", {
                encoding: "utf8"
            })).trim()
        } catch (A) {
            TGB.diag.debug(`error reading machine id: ${A}`)
        }
        try {
            return (await (0, an8.execAsync)("kenv -q smbios.system.uuid")).stdout.trim()
        } catch (A) {
            TGB.diag.debug(`error reading machine id: ${A}`)
        }
        return
    }
    PGB.getMachineId = on8
});
