
interface HeadlineBorderProps {
  isRightAligned?: boolean;
  size?: "small" | "medium" | "large";
  headlineText: string;
  children: string;
}

function HeadlineBorder({ isRightAligned=true, size="medium", headlineText, children }: HeadlineBorderProps) {
  return (
    <div className="relative flex justify-center">
      <div className={`absolute border-6 ${isRightAligned ? 'lg:right-16' : 'lg:left-16'} top-1/2 -translate-y-1/2
        ${size === 'medium' ? 'w-[260px] h-[380px]' : size === 'large' ? 'w-[300px] h-[420px]' : 'w-[260px] h-[340px]'}`}
          style={{ borderImage: "linear-gradient(90deg,#423A1F,#7C692D) 1" }}
      />
      <div className={`absolute ${isRightAligned ? 'lg:right-[100px]' : 'lg:left-[100px]'} top-1/2 -translate-y-1/2`}
      >
        <div className={`flex flex-col items-center ${isRightAligned ? 'lg:items-end' : 'lg:items-start'}`}>
          <h1 className={`border border-black font-dm-serif 
            ${size === 'medium' ? 'w-[300px] lg:w-[670px]' : size === 'large' ? 'w-[800px]' : 'w-[600px]'} 
            text-center ${isRightAligned ? 'lg:text-right' : 'lg:text-left'} 
            text-white text-[36px] lg:text-[64px] leading-tight`}
          >
            {headlineText}
          </h1>
          <p className={`font-dm-sans 
            ${size === 'medium' ? 'w-[350px]' : size === 'large' ? 'w-[500px]' : 'w-[510px]'} 
            text-center ${isRightAligned ? 'lg:text-right' : 'lg:text-left'} text-muted`}
          >
            {children}
          </p>
        </div>
      </div>
    </div>
    
  )
}

export default HeadlineBorder