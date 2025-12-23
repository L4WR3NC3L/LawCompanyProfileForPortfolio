
interface HeadlineBorderProps {
  isRightAligned?: boolean;
  size?: "small" | "medium" | "large";
  headlineText: string;
  children: React.ReactNode;
}

const sizeMap = {
  small: {
    border: 'max-w-[260px] aspect-[4/5]',
    headline: 'max-w-[24ch]',
    subHeadline: 'max-w-[510px]',
  },
  medium: {
    border: 'max-w-[260px] aspect-[3/4]',
    headline: 'max-w-[21ch]',
    subHeadline: 'max-w-[350px]',
  },
  large: {
    border: 'max-w-[300px] aspect-[3/4]',
    headline: 'max-w-[25ch]',
    subHeadline: 'max-w-[500px]',
  },
} as const


function HeadlineBorder({ isRightAligned=true, size="medium", headlineText, children }: HeadlineBorderProps) {
  const styles = sizeMap[size]

  const alignItems = isRightAligned ? 'lg:items-end' : 'lg:items-start'
  const alignText = isRightAligned ? 'lg:text-right' : 'lg:text-left'

  const OFFSET_POS = 'lg:translate-x-12'
  const OFFSET_NEG = 'lg:-translate-x-12'
  const offsetClass = isRightAligned ? OFFSET_NEG : OFFSET_POS

  return (
    <div className={`relative flex justify-center ${isRightAligned ? 'lg:justify-end' : 'lg:justify-start'} items-center w-full`}>
      <div aria-hidden="true" className={`absolute border-6 w-full top-1/2 -translate-y-1/2 ${styles.border} pointer-events-none`}
        style={{ borderImage: "linear-gradient(90deg,#423A1F,#7C692D) 1" }}
      />
      <div className={`absolute ${offsetClass} top-1/2 -translate-y-1/2`}
      >
        <div className={`flex flex-col items-center ${alignItems}`}>
          <h1 className={`font-dm-serif 
            ${styles.headline} 
            text-center ${alignText} 
            text-white text-[36px] lg:text-[64px] min-w-0 leading-tight`}
          >
            {headlineText}
          </h1>
          <p className={`font-dm-sans w-full ${styles.subHeadline} 
            text-center ${alignText} min-w-0 text-muted`}
          >
            {children}
          </p>
        </div>
      </div>
    </div>
    
  )
}

export default HeadlineBorder