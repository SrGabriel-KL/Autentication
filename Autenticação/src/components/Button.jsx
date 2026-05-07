export default function Button({ children }) {
  return (
    <button
      className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded transition"
    >
      {children}
    </button>
  );
}