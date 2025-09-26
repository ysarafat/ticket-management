export default function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="bg-green-500 hover:bg-green-600 w-full rounded py-2 text-white font-semibold cursor-pointer transition-all duration-200 text-center block"
    >
      {children}
    </button>
  );
}
