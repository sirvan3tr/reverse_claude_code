function wA7() {
    let A = Y3();
    if (!A) return {};
    return {
        email: A.emailAddress,
        account_uuid: A.accountUuid,
        organization_uuid: A.organizationUuid
    }
}

