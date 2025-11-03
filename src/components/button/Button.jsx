import './Button.css';

function Button({className, label, type, onClick, disabled}) {
    return (
        <button className={className} type={type}
                onClick={onClick}
                disabled={disabled}
        >
            {label}
        </button>
    )
}

export default Button;