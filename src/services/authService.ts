const fakeDelay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
    async requestMagicLink(email: string): Promise<void> {
        await fakeDelay(2000); // TODO : POST /auth/magic-link vers l'API C#
    },
};