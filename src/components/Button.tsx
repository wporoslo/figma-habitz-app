import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "medium" | "small" | "large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * The visual style variant of the button
	 * @default "primary"
	 */
	variant?: ButtonVariant;

	/**
	 * The size of the button
	 * @default "medium"
	 */
	size?: ButtonSize;

	/**
	 * Whether the button is disabled
	 * @default false
	 */
	disabled?: boolean;

	/**
	 * The content of the button
	 */
	children: ReactNode;

	/**
	 * Additional CSS classes
	 */
	className?: string;
}

/**
 * Button component with support for multiple variants and states
 * Implements the Habitz design system button component
 *
 * @example
 * ```tsx
 * <Button variant="primary">Click me</Button>
 * <Button variant="secondary" disabled>Disabled</Button>
 * <Button variant="tertiary" onClick={handleClick}>Tertiary</Button>
 * ```
 */
export default function Button({
	variant = "primary",
	size = "medium",
	disabled = false,
	children,
	className = "",
	...props
}: ButtonProps) {
	// Base styles applied to all buttons
	const baseStyles =
		"inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

	// Variant styles
	const variantStyles = {
		primary: `
			bg-button-primary
			text-text-primary
			border-2 border-border-primary
			hover:bg-button-primary-hover
			focus-visible:bg-button-primary-focused
			active:bg-button-primary-pressed
			disabled:bg-button-all-disabled
			disabled:text-text-invert
			disabled:border-button-all-disabled
		`,
		secondary: `
			bg-button-secondary
			text-text-primary
			border-2 border-border-primary
			hover:bg-button-secondary-hover
			focus-visible:bg-button-secondary-focused
			active:bg-button-secondary-pressed
			disabled:bg-button-all-disabled
			disabled:text-text-invert
			disabled:border-button-all-disabled
		`,
		tertiary: `
			bg-transparent
			text-text-primary
			border-2 border-transparent
			hover:bg-button-secondary-hover
			focus-visible:bg-button-secondary-focused
			active:bg-button-secondary-pressed
			disabled:bg-transparent
			disabled:text-text-contrast
			disabled:border-transparent
		`,
	};

	// Size styles
	const sizeStyles = {
		small: "px-3 py-1.5 text-sm min-h-[32px]",
		medium: "px-4 py-3 text-[18px] leading-6 min-h-[48px]",
		large: "px-6 py-4 text-lg min-h-[56px]",
	};

	const combinedClassName = `
		${baseStyles}
		${variantStyles[variant]}
		${sizeStyles[size]}
		${className}
	`
		.replace(/\s+/g, " ")
		.trim();

	return (
		<button
			type="button"
			className={combinedClassName}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	);
}
