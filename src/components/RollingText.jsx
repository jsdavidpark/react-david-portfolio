// Shows a word that rolls up and is replaced by a copy of itself.
// It moves when the pointer is over the parent, so the parent needs the class "group".
const RollingText = ({ children }) => {
    return (
        <span className="relative inline-block overflow-hidden leading-snug">
            <span className="block transition-transform duration-500 ease-smooth group-hover:-translate-y-full">
                {children}
            </span>

            <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full transition-transform duration-500 ease-smooth group-hover:translate-y-0"
            >
                {children}
            </span>
        </span>
    );
};

export default RollingText;
