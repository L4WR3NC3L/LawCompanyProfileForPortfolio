
interface CardProps {
    url: string;
    alt: string;
    title: string;
    children: React.ReactNode;
}

function Card({ url, alt, title, children }: CardProps) {
  return (
    <div className="w-full max-w-[300px] flex flex-col gap-2">
      <div className="relative aspect-square w-full bg-white">
        <img src={url} alt={alt} className="w-full h-full object-cover select-none pointer-events-none" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <h2 className="font-dm-serif text-primary text-[26px] lg:text-[30px] text-center">{title}</h2>
      <p className="font-dm-serif text-[14px] lg:text-[1em] text-muted">{children}</p>
    </div>
    
  )
}

export default Card