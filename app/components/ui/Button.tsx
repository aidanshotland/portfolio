import clsx from "clsx";

interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary" | "outline";
}

export default function Button({ text, variant = "primary" }: ButtonProps) {
  const baseStyles = "px-20 py-10 rounded-lg font-medium";

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    outline:
      "text-gray-50 border border-gray-400 text-black hover:bg-gray-50 hover:text-black",
  };

  return (
    <button className={clsx(baseStyles, variantStyles[variant])}>
      <h2>{text}</h2>
    </button>
  );
}
