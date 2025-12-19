
interface HeadlineBorderProps {
  isRightAligned?: boolean;
  size?: "small" | "medium" | "large";
  headlineText: string;
  children: string;
}

function HeadlineBorder({ isRightAligned=true, size="medium", headlineText, children }: HeadlineBorderProps) {
  return (
    <div className="relative">
      <div className={`absolute border-6 ${isRightAligned ? 'right-16' : 'left-16'} top-1/2 -translate-y-1/2 ${size === 'medium' ? 'w-[260px] h-[380px]' : size === 'large' ? 'w-[300px] h-[420px]' : 'w-[220px] h-[340px]'}`}
          style={{ borderImage: "linear-gradient(90deg,#423A1F,#7C692D) 1" }}
      />
      <div className={`absolute ${isRightAligned ? 'right-[100px]' : 'left-[100px]'} top-1/2 -translate-y-1/2`}>
        <div className={`flex flex-col ${isRightAligned ? 'items-end' : 'items-start'}`}>
          <h1 className={`font-dm-serif ${size === 'medium' ? 'w-[670px]' : size === 'large' ? 'w-[800px]' : 'w-[600px]'} ${isRightAligned ? 'text-right' : 'text-left'} text-white text-[64px] leading-tight`}>
            {headlineText}
          </h1>
          <p className={`font-dm-sans ${size === 'medium' ? 'w-[350px]' : size === 'large' ? 'w-[500px]' : 'w-[250px]'} ${isRightAligned ? 'text-right' : 'text-left'} text-muted`}>
            {children}
          </p>
        </div>
      </div>
    </div>
    
  )
}

export default HeadlineBorder