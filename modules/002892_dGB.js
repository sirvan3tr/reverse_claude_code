var dGB = U((uGB) => {
    Object.defineProperty(uGB, "__esModule", {
        value: !0
    });
    uGB.getMachineId = void 0;
    var Qa8 = LA("process"),
        b1A;
    async function Ba8() {
        if (!b1A) switch (Qa8.platform) {
            case "darwin":
                b1A = (await Promise.resolve().then(() => l(MGB()))).getMachineId;
                break;
            case "linux":
                b1A = (await Promise.resolve().then(() => l(jGB()))).getMachineId;
                break;
            case "freebsd":
                b1A = (await Promise.resolve().then(() => l(xGB()))).getMachineId;
                break;
            case "win32":
                b1A = (await Promise.resolve().then(() => l(bGB()))).getMachineId;
                break;
            default:
                b1A = (await Promise.resolve().then(() => l(gGB()))).getMachineId;
                break
        }
        return b1A()
    }
    uGB.getMachineId = Ba8
});
