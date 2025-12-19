
interface ImageWrapperProps {
    url: string;
    alt: string;
}

function ImageWrapper({ url, alt }: ImageWrapperProps) {
  return (
    <div className='w-[240px] h-[360px]'>
        <img src={url} alt={alt} className='w-full h-full object-cover' />
    </div>
  )
}

export default ImageWrapper