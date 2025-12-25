var dr1 = U((BjB) => {
    Object.defineProperty(BjB, "__esModule", {
        value: !0
    });
    BjB.GCE_LINUX_BIOS_PATHS = void 0;
    BjB.isGoogleCloudServerless = t_B;
    BjB.isGoogleComputeEngineLinux = e_B;
    BjB.isGoogleComputeEngineMACAddress = AjB;
    BjB.isGoogleComputeEngine = QjB;
    BjB.detectGCPResidency = zD3;
    var r_B = LA("fs"),
        s_B = LA("os");
    BjB.GCE_LINUX_BIOS_PATHS = {
        BIOS_DATE: "/sys/class/dmi/id/bios_date",
        BIOS_VENDOR: "/sys/class/dmi/id/bios_vendor"
    };
    var ED3 = /^42:01/;

    function t_B() {
        return !!(process.env.CLOUD_RUN_JOB || process.env.FUNCTION_NAME || process.env.K_SERVICE)
    }

    function e_B() {
        if ((0, s_B.platform)() !== "linux") return !1;
        try {
            (0, r_B.statSync)(BjB.GCE_LINUX_BIOS_PATHS.BIOS_DATE);
            let A = (0, r_B.readFileSync)(BjB.GCE_LINUX_BIOS_PATHS.BIOS_VENDOR, "utf8");
            return /Google/.test(A)
        } catch (A) {
            return !1
        }
    }

    function AjB() {
        let A = (0, s_B.networkInterfaces)();
        for (let Q of Object.values(A)) {
            if (!Q) continue;
            for (let {
                    mac: B
                }
                of Q)
                if (ED3.test(B)) return !0
        }
        return !1
    }

    function QjB() {
        return e_B() || AjB()
    }

    function zD3() {
        return t_B() || QjB()
    }
});
