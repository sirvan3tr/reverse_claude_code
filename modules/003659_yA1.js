function yA1(A, Q) {
    let B = ["SANDBOX_RUNTIME=1", "TMPDIR=/tmp/claude"];
    if (!A && !Q) return B;
    let G = ["localhost", "127.0.0.1", "::1", "*.local", ".local", "169.254.0.0/16", "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"].join(",");
    if (B.push(`NO_PROXY=${G}`), B.push(`no_proxy=${G}`), A) B.push(`HTTP_PROXY=http://localhost:${A}`), B.push(`HTTPS_PROXY=http://localhost:${A}`), B.push(`http_proxy=http://localhost:${A}`), B.push(`https_proxy=http://localhost:${A}`);
    if (Q) {
        if (B.push(`ALL_PROXY=socks5h://localhost:${Q}`), B.push(`all_proxy=socks5h://localhost:${Q}`), uM() === "macos") B.push(`GIT_SSH_COMMAND="ssh -o ProxyCommand='nc -X 5 -x localhost:${Q} %h %p'"`);
        if (B.push(`FTP_PROXY=socks5h://localhost:${Q}`), B.push(`ftp_proxy=socks5h://localhost:${Q}`), B.push(`RSYNC_PROXY=localhost:${Q}`), B.push(`DOCKER_HTTP_PROXY=http://localhost:${A||Q}`), B.push(`DOCKER_HTTPS_PROXY=http://localhost:${A||Q}`), A) B.push("CLOUDSDK_PROXY_TYPE=https"), B.push("CLOUDSDK_PROXY_ADDRESS=localhost"), B.push(`CLOUDSDK_PROXY_PORT=${A}`);
        B.push(`GRPC_PROXY=socks5h://localhost:${Q}`), B.push(`grpc_proxy=socks5h://localhost:${Q}`)
    }
    return B
}

