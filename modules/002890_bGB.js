var bGB = U((vGB) => {
    Object.defineProperty(vGB, "__esModule", {
        value: !0
    });
    vGB.getMachineId = void 0;
    var yGB = LA("process"),
        rn8 = gsA(),
        sn8 = y9();
    async function tn8() {
        let Q = "%windir%\\System32\\REG.exe";
        if (yGB.arch === "ia32" && "PROCESSOR_ARCHITEW6432" in yGB.env) Q = "%windir%\\sysnative\\cmd.exe /c " + Q;
        try {
            let G = (await (0, rn8.execAsync)(`${Q} QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`)).stdout.split("REG_SZ");
            if (G.length === 2) return G[1].trim()
        } catch (B) {
            sn8.diag.debug(`error reading machine id: ${B}`)
        }
        return
    }
    vGB.getMachineId = tn8
});
