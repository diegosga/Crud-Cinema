export function Select({
    id,
    label,
    value,
    onChange,
    options = [],
    required = false,
    disabled = false,
    variant = "form-select"
}) {
    return (
        <div className="mb-3">
            {label && <label className="form-label" htmlFor={id}>{label}</label>}
            <select
                id={id}
                className={`form-select form-select-sm ${variant}`}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
            >
                <option value="" disabled>Selecione uma opção</option>
                {options.map((option, index) => (
                    <option key={index} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}