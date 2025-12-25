var n5 = O(() => {
    e2();
    K5();
    HQ();
    FY();
    AB();
    cY();
    Bq1 = l(agA(), 1);
    RB4 = W0(async () => {
        try {
            let A = r9(),
                Q = setTimeout(() => A.abort(), 1000);
            return await SQ.head("http://1.1.1.1", {
                signal: A.signal
            }), clearTimeout(Q), !0
        } catch {
            return !1
        }
    });
    _B4 = W0(async () => {
        let A = [];
        if (await e3A("npm")) A.push("npm");
        if (await e3A("yarn")) A.push("yarn");
        if (await e3A("pnpm")) A.push("pnpm");
        return A
    }), jB4 = W0(async () => {
        let A = [];
        if (await e3A("bun")) A.push("bun");
        if (await e3A("deno")) A.push("deno");
        if (await e3A("node")) A.push("node");
        return A
    }), UBQ = W0(() => {
        try {
            return jA().existsSync("/proc/sys/fs/binfmt_misc/WSLInterop")
        } catch (A) {
            return !1
        }
    }), TB4 = W0(() => {
        try {
            if (!UBQ()) return !1;
            let {
                cmd: A
            } = Bq1.findActualExecutable("npm", []);
            return A.startsWith("/mnt/c/")
        } catch (A) {
            return !1
        }
    }), Gq1 = ["pycharm", "intellij", "webstorm", "phpstorm", "rubymine", "clion", "goland", "rider", "datagrip", "appcode", "dataspell", "aqua", "gateway", "fleet", "jetbrains", "androidstudio"];
    xB4 = W0(() => {
        if (process.env.CODESPACES === "true") return "codespaces";
        if (process.env.GITPOD_WORKSPACE_ID) return "gitpod";
        if (process.env.REPL_ID || process.env.REPL_SLUG) return "replit";
        if (process.env.PROJECT_DOMAIN) return "glitch";
        if (process.env.VERCEL === "1") return "vercel";
        if (process.env.RAILWAY_ENVIRONMENT_NAME || process.env.RAILWAY_SERVICE_NAME) return "railway";
        if (process.env.RENDER === "true") return "render";
        if (process.env.NETLIFY === "true") return "netlify";
        if (process.env.DYNO) return "heroku";
        if (process.env.FLY_APP_NAME || process.env.FLY_MACHINE_ID) return "fly.io";
        if (process.env.CF_PAGES === "1") return "cloudflare-pages";
        if (process.env.DENO_DEPLOYMENT_ID) return "deno-deploy";
        if (process.env.AWS_LAMBDA_FUNCTION_NAME) return "aws-lambda";
        if (process.env.AWS_EXECUTION_ENV === "AWS_ECS_FARGATE") return "aws-fargate";
        if (process.env.AWS_EXECUTION_ENV === "AWS_ECS_EC2") return "aws-ecs";
        try {
            if (jA().existsSync("/sys/hypervisor/uuid")) {
                if (jA().readFileSync("/sys/hypervisor/uuid", {
                        encoding: "utf8"
                    }).trim().toLowerCase().startsWith("ec2")) return "aws-ec2"
            }
        } catch {}
        if (process.env.K_SERVICE) return "gcp-cloud-run";
        if (process.env.GOOGLE_CLOUD_PROJECT) return "gcp";
        if (process.env.WEBSITE_SITE_NAME || process.env.WEBSITE_SKU) return "azure-app-service";
        if (process.env.AZURE_FUNCTIONS_ENVIRONMENT) return "azure-functions";
        if (process.env.APP_URL?.includes("ondigitalocean.app")) return "digitalocean-app-platform";
        if (process.env.SPACE_CREATOR_USER_ID) return "huggingface-spaces";
        if (process.env.GITHUB_ACTIONS === "true") return "github-actions";
        if (process.env.GITLAB_CI === "true") return "gitlab-ci";
        if (process.env.CIRCLECI) return "circleci";
        if (process.env.BUILDKITE) return "buildkite";
        if (F0(!1)) return "ci";
        if (process.env.KUBERNETES_SERVICE_HOST) return "kubernetes";
        try {
            if (jA().existsSync("/.dockerenv")) return "docker"
        } catch {}
        if (DQ.platform === "darwin") return "unknown-darwin";
        if (DQ.platform === "linux") return "unknown-linux";
        if (DQ.platform === "win32") return "unknown-win32";
        return "unknown"
    }), DQ = {
        hasInternetAccess: RB4,
        isCI: F0(!1),
        platform: ["win32", "darwin"].includes(process.platform) ? process.platform : "linux",
        arch: process.arch,
        nodeVersion: process.version,
        terminal: SB4(),
        getPackageManagers: _B4,
        getRuntimes: jB4,
        isRunningWithBun: W0(Ae),
        isWslEnvironment: UBQ,
        isNpmFromWindowsPath: TB4,
        isConductor: PB4,
        detectDeploymentEnvironment: xB4
    }
});

