export const TAG_COLORS = {
    green: {text: '#14532D', background: '#DCEFE0'},
    yellow: {text: '#713F12', background: '#F7EBC4'},
    peach: {text: '#7C2D12', background: '#FBE3CF'},
    blue: {text: '#1E3A8A', background: '#DCE9F7'},
    purple: {text: '#3730A3', background: '#E3E1F7'},
    neutral: {text: '#4A443B', background: '#EEE9E0'},
};

const TAG_COLORS_BY_NAME = {
    'Free': TAG_COLORS.green,
    'Prize': TAG_COLORS.yellow,
    'Deal': TAG_COLORS.peach,
    'League': TAG_COLORS.purple,
    'Book online': TAG_COLORS.blue,
    'Online sign-up': TAG_COLORS.blue,
    'Email sign-up': TAG_COLORS.blue,
    'SMS sign-up': TAG_COLORS.blue,
    'Instagram DM sign-up': TAG_COLORS.blue,
    'FB DM sign-up': TAG_COLORS.blue,
    'Tickets': TAG_COLORS.blue,
};

export function getTagColors(tagName) {
    return TAG_COLORS_BY_NAME[tagName] ?? TAG_COLORS.neutral;
}
