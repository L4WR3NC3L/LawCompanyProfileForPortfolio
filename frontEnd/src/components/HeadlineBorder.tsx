
function HeadlineBorder() {
  return (
    <div className="relative">
      <div className="absolute border-6 right-16 top-1/2 -translate-y-1/2 h-[380px] w-[260px]"
          style={{ borderImage: "linear-gradient(90deg,#423A1F,#7C692D) 1" }}
      />
      <div className="absolute right-[100px] top-1/2 -translate-y-1/2">
        <div className="flex flex-col items-end">
          <h1 className="font-dm-serif w-[670px] text-right text-white text-[64px] leading-tight">
            Your Legal Matters Serve Serious Attention
          </h1>
          <p className="w-[260px] text-right text-muted text-[12px]">
            Trusted legal counsel dedicated to protecting your rights and interests.
          </p>
        </div>
      </div>
    </div>
    
  )
}

export default HeadlineBorder