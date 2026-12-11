
function TextField({ label, name, type, value, onChange }) {
    return (
      <div className="mb-4">
        <label className="block mb-2 text-sm">
          {label}
        </label>
  
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg bg-gray-800 border border-gray-600 p-3 text-white"
        />
      </div>
    );
  }
  
  export default TextField;
  