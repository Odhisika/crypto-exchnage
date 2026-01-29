export function Button({ className = "", variant = "default", size = "default", ...props }) {
	const base =
		"inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50";
	const variants = {
		default: "bg-black text-white hover:bg-gray-800",
		secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
		outline: "border border-input bg-transparent hover:bg-gray-50",
		ghost: "hover:bg-gray-100",
		link: "text-primary underline-offset-4 hover:underline",
	};
	const sizes = {
		default: "h-10 px-4 py-2",
		sm: "h-9 px-3",
		lg: "h-11 px-8",
		icon: "h-10 w-10",
	};

	const classes = [base, variants[variant], sizes[size], className].filter(Boolean).join(" ");
	return <button className={classes} {...props} />;
} 