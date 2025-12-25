var jGB = U((RGB) => {
    Object.defineProperty(RGB, "__esModule", {
        value: !0
    });
    RGB.getMachineId = void 0;
    var cn8 = LA("fs"),
        ln8 = y9();
    async function in8() {
        let A = ["/etc/machine-id", "/var/lib/dbus/machine-id"];
        for (let Q of A) try {
            return (await cn8.promises.readFile(Q, {
                encoding: "utf8"
            })).trim()
        } catch (B) {
            ln8.diag.debug(`error reading machine id: ${B}`)
        }
        return
    }
    RGB.getMachineId = in8
});
