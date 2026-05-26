function InputField({ label, placeholder, type = "text", value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[#353535]">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="rounded-md border px-4 py-3 text-[#6b7280] outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default InputField;
