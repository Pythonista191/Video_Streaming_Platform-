export function serializeAuthUser(user) {
    return {
        id: user.id,
        email: user.email
    };
}
