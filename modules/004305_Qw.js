function Qw(A, Q) {
    if (!Q.match(/^[0-9a-zA-Z-.]+$/)) {
        let B = Error("Invalid tenant id provided. You can locate your tenant id by following the instructions listed here: https://learn.microsoft.com/partner-center/find-ids-and-domain-names.");
        throw A.info(UG("", B)), B
    }
}

