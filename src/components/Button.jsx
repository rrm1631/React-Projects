function Button({className = "", size = "default", children}) {

    const baseClass = "relative overflow-hidden rounded-full font-medium focus:outline-none"
    + " bg-transparent border border-white text-white px-6 py-3 rounded hover:bg-sky-800 hover:text-white transition"

    const sizeClass = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    const classes = `${baseClass} ${sizeClass[size]} ${className}}`

    return (
       <button className={classes}>
            <span className="relative flex item-center justify-center gap-2">
                {children}
            </span>
       </button>
    )
}

export default Button  