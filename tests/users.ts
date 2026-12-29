export const users = {
    standard: {
        username: 'standard_user',
        password: process.env.STANDARD_USER_PASSWORD ?? '',
        stateFile: 'playwright/.auth/standard-user.json',
    },
    visual: {
        username: 'visual_user',
        password: process.env.VISUAL_USER_PASSWORD ?? '',
        stateFile: 'playwright/.auth/visual-user.json',
    },
};