export function serializeUser(user) {
    return {
        id: user.id,
        email: user.email
    };
}
