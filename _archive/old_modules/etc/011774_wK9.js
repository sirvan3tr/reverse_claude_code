function wK9() {
    let A = UK9(),
        Q = A.email;
    return {
        id: A.deviceId,
        sessionId: A.sessionId,
        deviceID: A.deviceId,
        ...A.organizationUuid && {
            organizationUUID: A.organizationUuid
        },
        ...A.accountUuid && {
            accountUUID: A.accountUuid
        },
        ...A.userType && {
            userType: A.userType
        },
        ...A.subscriptionType && {
            subscriptionType: A.subscriptionType
        },
        ...A.firstTokenTime && {
            firstTokenTime: A.firstTokenTime
        },
        ...Q && {
            email: Q
        },
        ...A.appVersion && {
            appVersion: A.appVersion
        },
        ...A.githubActionsMetadata && {
            githubActionsMetadata: A.githubActionsMetadata
        }
    }
}
