export const Flex = ({ children, direction = 'row' }) => {
    return `<div style="display: flex; flex-direction: ${direction}">${children}</div>`;
};