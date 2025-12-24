
interface ImageWrapperProps {
    url: string;
    alt: string;
    title?: string;
    children?: string;
    isPotrait?: boolean;
}

function ImageWrapper({ url, alt, isPotrait=true, title, children }: ImageWrapperProps) {
  return (
    <div
      className={`relative overflow-hidden group
      ${isPotrait ? "w-full max-w-[240px] aspect-[2/3]" : "w-full max-w-[300px] aspect-square"}`}
    >
      {/* Image */}
      <img src={url} alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Text */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4
                      opacity-0 translate-y-4 transition-all duration-300
                      group-hover:opacity-100 group-hover:translate-y-0">
        {title && (
          <h3 className="text-white text-lg font-semibold mb-2">
            {title}
          </h3>
        )}
        {children && (
          <p className="text-white text-sm opacity-90">
            {children}
          </p>
        )}
      </div>
    </div>
  )
}

export default ImageWrapper