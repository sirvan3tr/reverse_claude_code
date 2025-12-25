function R00(A, Q) {
    if (!Q.match(/^[0-9a-zA-Z-._ ]+$/)) {
        let B = Error("Invalid subscription provided. You can locate your subscription by following the instructions listed here: https://learn.microsoft.com/azure/azure-portal/get-subscription-tenant-id.");
        throw A.info(UG("", B)), B
    }
}
