var MGB = U((LGB) => {
    Object.defineProperty(LGB, "__esModule", {
        value: !0
    });
    LGB.getMachineId = void 0;
    var mn8 = gsA(),
        dn8 = y9();
    async function pn8() {
        try {
            let Q = (await (0, mn8.execAsync)('ioreg -rd1 -c "IOPlatformExpertDevice"')).stdout.split(`
`).find((G) => G.includes("IOPlatformUUID"));
            if (!Q) return;
            let B = Q.split('" = "');
            if (B.length === 2) return B[1].slice(0, -1)
        } catch (A) {
            dn8.diag.debug(`error reading machine id: ${A}`)
        }
        return
    }
    LGB.getMachineId = pn8
});
