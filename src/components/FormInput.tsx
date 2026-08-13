interface FormInputProps {
  icon: string;
  placeholder: string;
  name: string;
  required?: boolean;
  type?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  icon,
  placeholder,
  name,
  required = false,
  type = "text",
}) => {
  return (
    <label className="group flex gap-3 items-center px-5 py-3 w-full bg-white/[0.045] rounded-2xl border border-white/10 min-h-[54px] transition-all duration-200 focus-within:border-[#02C9BF]/45 focus-within:ring-4 focus-within:ring-[#02C9BF]/[0.06]">
      <img
        loading="lazy"
        src={icon}
        alt=""
        aria-hidden="true"
        className="object-contain shrink-0 w-5 h-5 opacity-55 group-focus-within:opacity-90 transition-opacity"
      />
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        required={required}
        className="flex-1 bg-transparent outline-none text-white placeholder:text-white/35"
      />
    </label>
  );
};
