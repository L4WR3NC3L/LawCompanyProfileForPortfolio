
interface ImageWrapperProps {
    url: string;
    alt: string;
    title: string;
    children: React.ReactNode;
}

function ImageWrapper({ url, alt, title, children }: ImageWrapperProps) {
  return (
    <div className="w-[300px] flex flex-col gap-4">
      <div className="relative w-full h-[300px] bg-white">
        <img src={url} alt={alt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <h2 className="font-dm-serif text-primary text-[36px] text-center">{title}</h2>
      <p className="text-muted">{children}</p>
    </div>
    
  )
}

export default ImageWrapper