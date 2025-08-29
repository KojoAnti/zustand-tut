// Button.jsx
export default function Button({ children, variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-md transition duration-150 focus:outline-none focus-visible:ring px-5 py-2";

  const variants = {
    increment: "bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-300",
    decrement: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-300",
    reset: "bg-gray-200 text-gray-600 hover:bg-gray-300 focus-visible:ring-gray-400",
  };

  const variantClass = variants[variant] || variants.increment;  return (
    <button className={`${base} ${variantClass}`} {...props}>
      {children}
    </button>
  );
}