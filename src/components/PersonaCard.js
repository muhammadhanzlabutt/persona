/* eslint-disable @next/next/no-img-element */

export default function PersonaCard({ 
  name, 
  image, 
  variant = "light", 
  demographics = {}, 
  bio = "", 
  coreNeeds = [], 
  frustrations = [], 
  brands = [], 
  personality = [],
  platform = "Website",
  paymentMedium = "Digital Payment",
  citation = ""
}) {
  const isDark = variant === "dark";
  const bgClass = isDark ? "bg-[#1C1C1E] text-white" : "bg-white text-black";
  const labelClass = isDark ? "text-zinc-500" : "text-gray-400";
  const valueClass = isDark ? "text-white" : "text-black";
  const brandBlue = "#4621FF"; 
  const accentColor = isDark ? "#A095FF" : brandBlue;

  return (
    <div className={`w-[780px] p-[50px] rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex flex-col gap-10 ${bgClass} font-sans leading-tight border ${isDark ? 'border-zinc-800' : 'border-zinc-100'} transition-all duration-500 italic`}>
      {/* Top Header */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-8 flex-1">
          <h2 className={`text-[46px] font-[900] ${isDark ? 'text-zinc-100' : 'text-[#4621FF]'} tracking-wide`}>{name}</h2>
          
          <div className="flex flex-col gap-3.5">
            {Object.entries(demographics).map(([K, V]) => (
              <div key={K} className="grid grid-cols-[160px_1fr] items-center">
                <span className={`text-[12px] font-bold uppercase tracking-[0.2em] ${labelClass}`}>{K}</span>
                <span className={`text-[15px] font-[800] uppercase tracking-wide ${valueClass}`}>{V}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="w-[170px] h-[170px] rounded-full overflow-hidden border-[1px] border-gray-300 mt-2 shrink-0 bg-zinc-50 flex items-center justify-center p-1 relative">
           <img src={image} alt={name} className="w-full h-full object-cover rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-[1fr_1fr] gap-[60px] mt-6">
        {/* Left Column */}
        <div className="flex flex-col gap-[35px]">
          <div className="flex flex-col gap-4">
            <h3 className={`text-[14px] font-[900] uppercase tracking-[0.25em]`} style={{ color: accentColor }}>Bio</h3>
            <p className="text-[14px] leading-[1.7] font-[500] text-gray-700 dark:text-gray-300">{bio}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className={`text-[14px] font-[900] uppercase tracking-[0.25em]`} style={{ color: accentColor }}>Core Needs</h3>
            <ul className="list-none flex flex-col gap-4 text-[13px] leading-[1.6] font-[600] text-gray-700 dark:text-gray-300">
              {coreNeeds.map((need, i) => (
                <li key={i} className="flex gap-3">
                   <div className="w-[4px] h-[4px] bg-gray-500 rounded-full mt-[8px] shrink-0"></div>
                   <span>{need}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-[35px]">
          <div className="flex flex-col gap-4">
             <h3 className={`text-[14px] font-[900] uppercase tracking-[0.25em]`} style={{ color: accentColor }}>Frustrations</h3>
             <ul className="list-none flex flex-col gap-4 text-[13px] leading-[1.6] font-[600] text-gray-700 dark:text-gray-300">
              {frustrations.map((f, i) => (
                 <li key={i} className="flex gap-3">
                   <div className="w-[4px] h-[4px] bg-gray-500 rounded-full mt-[8px] shrink-0"></div>
                   <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col gap-5">
            <h3 className={`text-[14px] font-[900] uppercase tracking-[0.25em]`} style={{ color: accentColor }}>Brands</h3>
            <div className="flex gap-3 items-center flex-wrap">
                {brands.map((b, i) => (
                    <div key={i} className={`px-4 py-2.5 rounded-lg bg-[#F5F5F7] text-[11px] font-[800] text-gray-500 flex items-center justify-center ${isDark ? 'bg-zinc-800 text-zinc-400' : ''}`}>
                        {b}
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_1fr] gap-[60px] items-end mt-4">
        {/* Bottom Left */}
        <div className="flex flex-col gap-[35px]">
          {citation && (
            <div className={`p-[26px] rounded-[24px] border border-gray-100 flex gap-4 ${isDark ? 'bg-zinc-800/50 border-gray-700' : 'bg-gray-50/50'}`}>
              <div className="text-[#4621FF] text-[30px] font-serif leading-none opacity-80 mt-[-10px]">“</div>
              <p className="text-[13px] leading-[1.6] font-[700] text-gray-800 dark:text-gray-200">{citation}</p>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-[15px] gap-y-3">
             <span className="text-[14px] font-[900] tracking-wider text-black dark:text-white mr-2">Personality</span>
             {personality.map(p => <span key={p} className="px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-gray-300 text-[11px] font-[800] uppercase tracking-wide">{p}</span>)}
          </div>
        </div>

        {/* Bottom Right */}
        <div className="flex gap-[40px] pb-2">
            <div className="flex flex-col gap-3">
              <span className="text-[14px] font-[900] tracking-wider text-black dark:text-white">Payment medium</span>
              <div className={`px-4 py-2.5 bg-gray-50 dark:bg-zinc-800 border ${isDark ? 'border-zinc-700': 'border-gray-200'} rounded-xl text-[11px] font-[700] text-gray-600 dark:text-gray-300 inline-block`}>{paymentMedium}</div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[14px] font-[900] tracking-wider text-black dark:text-white">Platform</span>
              <div className={`px-4 py-2.5 bg-gray-50 dark:bg-zinc-800 border ${isDark ? 'border-zinc-700': 'border-gray-200'} rounded-xl text-[11px] font-[700] text-gray-600 dark:text-gray-300 inline-block`}>{platform}</div>
            </div>
        </div>
      </div>

    </div>
  );
}

