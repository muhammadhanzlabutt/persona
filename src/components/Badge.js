export default function Badge({ text, icon, variant = "default", className = "" }) {
  const variants = {
    yellow: "bg-[#FFD700] text-[#000000] px-[32px] py-[18px] rounded-[18px] font-bold inline-flex items-center gap-[30px] text-[37.6px] font-manrope leading-[1.135]",
    dark: "bg-[#0A0A0A] text-[#FFFFFF] px-[32px] py-[18px] rounded-[18px] font-bold inline-flex items-center gap-[30px] text-[37.6px] font-manrope leading-[1.135]",
    white: "bg-white text-zinc-900 px-1 py-1 pr-4 rounded-md font-bold inline-flex w-fit items-center gap-2 shadow-sm text-lg",
    default: "bg-white/10 text-white px-3 py-1.5 rounded-lg text-xs font-medium inline-flex"
  };

  return (
    <div className={`${variants[variant]} ${className}`}>
      {variant === 'white' ? (
         <>
           <span className="bg-white text-black px-3 py-1.5 rounded-md text-xl">By</span>
           <span className="text-[#5235E8] text-xl">{text}</span>
         </>
      ) : (
         <>
           {icon && <span className="">{icon}</span>}
           {text}
         </>
      )}
    </div>
  );
}
