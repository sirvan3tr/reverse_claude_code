function mvA() {
    let A = _b();
    try {
        if (!zp2(A.executable)) return;
        if (zo5(A.executable)) {
            k(`Skipping removal of ${A.executable} - appears to be npm-managed`);
            return
        }
        Yo5(A.executable), k(`Removed claude symlink at ${A.executable}`)
    } catch (Q) {
        t(Error(`Failed to remove claude symlink: ${Q}`))
    }
}

