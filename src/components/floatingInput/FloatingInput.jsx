export default function FloatingInput({
  label,
  type,
  placeholder,
  valueOfInput,
}) {
  return (
    <div className="relative w-full mb-5">
      <fieldset>
        {/* Input */}
        <input
          type={type}
          placeholder={placeholder}
          className="
          peer
          w-full
          h-11
          px-3
          rounded-lg
          border
          border-gray-300
          text-sm
          outline-none
          focus:border-violet-600
          placeholder:text-gray-400
        "
          value={`${valueOfInput}`}
        />
        <legend>
          <label
            className="
          absolute
          left-3
          -top-2.5
          px-1
          text-xs
          font-medium
          text-violet-600
          pointer-events-none
        "
          >
            {label}
          </label>
        </legend>
      </fieldset>
    </div>
  );
}
