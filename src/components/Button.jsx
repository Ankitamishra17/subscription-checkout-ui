function Button({ text, className, type = "button" }) {
  return (
    <button
      type={type}
      className={`px-5 py-2 rounded font-medium ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;
