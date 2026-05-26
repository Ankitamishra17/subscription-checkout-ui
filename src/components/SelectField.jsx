function SelectField({ label, placeholder = "Select", options = [] }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[#353535]">{label}</label>

      <select className="rounded-md border px-4 py-3 outline-none">
        <option value="">{placeholder}</option>

        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectField;
