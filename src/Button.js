const Button = ({ children, variant = 'primary' }) => {
    return `<button class="stitch-btn stitch-btn-${variant}">${children}</button>`;
};
export default Button;