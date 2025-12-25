function $j2(A) {
    switch (A.type) {
        case "not_logged_in":
            return "Please run /login and sign in with your Claude.ai account (not Console).";
        case "no_remote_environment":
            return "No environments available, please ensure you've gone through onboarding at claude.ai/code";
        case "not_in_git_repo":
            return "Background tasks require a git repository. Initialize git or run from a git repository.";
        case "github_app_not_installed":
            return `The Claude GitHub app must be installed on this repository first.
https://github.com/apps/claude/installations/new`
    }
}

