var jpA = U((UZQ) => {
    var {
        _optionalChain: ue
    } = CQ();
    Object.defineProperty(UZQ, "__esModule", {
        value: !0
    });
    var gN4 = LA("child_process"),
        VZQ = LA("fs"),
        bO = LA("os"),
        uN4 = LA("path"),
        HZQ = LA("util"),
        DZQ = G6(),
        FZQ = HZQ.promisify(VZQ.readFile),
        EZQ = HZQ.promisify(VZQ.readdir),
        zZQ = "Context",
        mN4 = (A = {}) => {
            let Q, B = {
                app: !0,
                os: !0,
                device: !0,
                culture: !0,
                cloudResource: !0,
                ...A
            };
            async function G(Y) {
                if (Q === void 0) Q = Z();
                let J = pN4(await Q);
                return Y.contexts = {
                    ...Y.contexts,
                    app: {
                        ...J.app,
                        ...ue([Y, "access", (X) => X.contexts, "optionalAccess", (X) => X.app])
                    },
                    os: {
                        ...J.os,
                        ...ue([Y, "access", (X) => X.contexts, "optionalAccess", (X) => X.os])
                    },
                    device: {
                        ...J.device,
                        ...ue([Y, "access", (X) => X.contexts, "optionalAccess", (X) => X.device])
                    },
                    culture: {
                        ...J.culture,
                        ...ue([Y, "access", (X) => X.contexts, "optionalAccess", (X) => X.culture])
                    },
                    cloud_resource: {
                        ...J.cloud_resource,
                        ...ue([Y, "access", (X) => X.contexts, "optionalAccess", (X) => X.cloud_resource])
                    }
                }, Y
            }
            async function Z() {
                let Y = {};
                if (B.os) Y.os = await cN4();
                if (B.app) Y.app = iN4();
                if (B.device) Y.device = $ZQ(B.device);
                if (B.culture) {
                    let J = lN4();
                    if (J) Y.culture = J
                }
                if (B.cloudResource) Y.cloud_resource = tN4();
                return Y
            }
            return {
                name: zZQ,
                setupOnce() {},
                processEvent(Y) {
                    return G(Y)
                }
            }
        },
        CZQ = DZQ.defineIntegration(mN4),
        dN4 = DZQ.convertIntegrationFnToClass(zZQ, CZQ);

    function pN4(A) {
        if (ue([A, "optionalAccess", (Q) => Q.app, "optionalAccess", (Q) => Q.app_memory])) A.app.app_memory = process.memoryUsage().rss;
        if (ue([A, "optionalAccess", (Q) => Q.device, "optionalAccess", (Q) => Q.free_memory])) A.device.free_memory = bO.freemem();
        return A
    }
    async function cN4() {
        let A = bO.platform();
        switch (A) {
            case "darwin":
                return rN4();
            case "linux":
                return sN4();
            default:
                return {
                    name: nN4[A] || A, version: bO.release()
                }
        }
    }

    function lN4() {
        try {
            if (typeof process.versions.icu !== "string") return;
            let A = new Date(900000000);
            if (new Intl.DateTimeFormat("es", {
                    month: "long"
                }).format(A) === "enero") {
                let B = Intl.DateTimeFormat().resolvedOptions();
                return {
                    locale: B.locale,
                    timezone: B.timeZone
                }
            }
        } catch (A) {}
        return
    }

    function iN4() {
        let A = process.memoryUsage().rss;
        return {
            app_start_time: new Date(Date.now() - process.uptime() * 1000).toISOString(),
            app_memory: A
        }
    }

    function $ZQ(A) {
        let Q = {},
            B;
        try {
            B = bO.uptime && bO.uptime()
        } catch (G) {}
        if (typeof B === "number") Q.boot_time = new Date(Date.now() - B * 1000).toISOString();
        if (Q.arch = bO.arch(), A === !0 || A.memory) Q.memory_size = bO.totalmem(), Q.free_memory = bO.freemem();
        if (A === !0 || A.cpu) {
            let G = bO.cpus();
            if (G && G.length) {
                let Z = G[0];
                Q.processor_count = G.length, Q.cpu_description = Z.model, Q.processor_frequency = Z.speed
            }
        }
        return Q
    }
    var nN4 = {
            aix: "IBM AIX",
            freebsd: "FreeBSD",
            openbsd: "OpenBSD",
            sunos: "SunOS",
            win32: "Windows"
        },
        aN4 = [{
            name: "fedora-release",
            distros: ["Fedora"]
        }, {
            name: "redhat-release",
            distros: ["Red Hat Linux", "Centos"]
        }, {
            name: "redhat_version",
            distros: ["Red Hat Linux"]
        }, {
            name: "SuSE-release",
            distros: ["SUSE Linux"]
        }, {
            name: "lsb-release",
            distros: ["Ubuntu Linux", "Arch Linux"]
        }, {
            name: "debian_version",
            distros: ["Debian"]
        }, {
            name: "debian_release",
            distros: ["Debian"]
        }, {
            name: "arch-release",
            distros: ["Arch Linux"]
        }, {
            name: "gentoo-release",
            distros: ["Gentoo Linux"]
        }, {
            name: "novell-release",
            distros: ["SUSE Linux"]
        }, {
            name: "alpine-release",
            distros: ["Alpine Linux"]
        }],
        oN4 = {
            alpine: (A) => A,
            arch: (A) => tx(/distrib_release=(.*)/, A),
            centos: (A) => tx(/release ([^ ]+)/, A),
            debian: (A) => A,
            fedora: (A) => tx(/release (..)/, A),
            mint: (A) => tx(/distrib_release=(.*)/, A),
            red: (A) => tx(/release ([^ ]+)/, A),
            suse: (A) => tx(/VERSION = (.*)\n/, A),
            ubuntu: (A) => tx(/distrib_release=(.*)/, A)
        };

    function tx(A, Q) {
        let B = A.exec(Q);
        return B ? B[1] : void 0
    }
    async function rN4() {
        let A = {
            kernel_version: bO.release(),
            name: "Mac OS X",
            version: `10.${Number(bO.release().split(".")[0])-4}`
        };
        try {
            let Q = await new Promise((B, G) => {
                gN4.execFile("/usr/bin/sw_vers", (Z, Y) => {
                    if (Z) {
                        G(Z);
                        return
                    }
                    B(Y)
                })
            });
            A.name = tx(/^ProductName:\s+(.*)$/m, Q), A.version = tx(/^ProductVersion:\s+(.*)$/m, Q), A.build = tx(/^BuildVersion:\s+(.*)$/m, Q)
        } catch (Q) {}
        return A
    }

    function KZQ(A) {
        return A.split(" ")[0].toLowerCase()
    }
    async function sN4() {
        let A = {
            kernel_version: bO.release(),
            name: "Linux"
        };
        try {
            let Q = await EZQ("/etc"),
                B = aN4.find((X) => Q.includes(X.name));
            if (!B) return A;
            let G = uN4.join("/etc", B.name),
                Z = (await FZQ(G, {
                    encoding: "utf-8"
                })).toLowerCase(),
                {
                    distros: Y
                } = B;
            A.name = Y.find((X) => Z.indexOf(KZQ(X)) >= 0) || Y[0];
            let J = KZQ(A.name);
            A.version = oN4[J](Z)
        } catch (Q) {}
        return A
    }

    function tN4() {
        if (process.env.VERCEL) return {
            "cloud.provider": "vercel",
            "cloud.region": process.env.VERCEL_REGION
        };
        else if (process.env.AWS_REGION) return {
            "cloud.provider": "aws",
            "cloud.region": process.env.AWS_REGION,
            "cloud.platform": process.env.AWS_EXECUTION_ENV
        };
        else if (process.env.GCP_PROJECT) return {
            "cloud.provider": "gcp"
        };
        else if (process.env.ALIYUN_REGION_ID) return {
            "cloud.provider": "alibaba_cloud",
            "cloud.region": process.env.ALIYUN_REGION_ID
        };
        else if (process.env.WEBSITE_SITE_NAME && process.env.REGION_NAME) return {
            "cloud.provider": "azure",
            "cloud.region": process.env.REGION_NAME
        };
        else if (process.env.IBM_CLOUD_REGION) return {
            "cloud.provider": "ibm_cloud",
            "cloud.region": process.env.IBM_CLOUD_REGION
        };
        else if (process.env.TENCENTCLOUD_REGION) return {
            "cloud.provider": "tencent_cloud",
            "cloud.region": process.env.TENCENTCLOUD_REGION,
            "cloud.account.id": process.env.TENCENTCLOUD_APPID,
            "cloud.availability_zone": process.env.TENCENTCLOUD_ZONE
        };
        else if (process.env.NETLIFY) return {
            "cloud.provider": "netlify"
        };
        else if (process.env.FLY_REGION) return {
            "cloud.provider": "fly.io",
            "cloud.region": process.env.FLY_REGION
        };
        else if (process.env.DYNO) return {
            "cloud.provider": "heroku"
        };
        else return
    }
    UZQ.Context = dN4;
    UZQ.getDeviceContext = $ZQ;
    UZQ.nodeContextIntegration = CZQ;
    UZQ.readDirAsync = EZQ;
    UZQ.readFileAsync = FZQ
});
