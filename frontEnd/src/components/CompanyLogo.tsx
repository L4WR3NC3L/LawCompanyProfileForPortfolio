import Logo from "@/assets/images/logo1.jpg"

interface CompanyLogoProps {
  isLightMode?: boolean;
}

function CompanyLogo({ isLightMode = true }: CompanyLogoProps) {
  return (
    <div className="flex items-center justify-center">
      <div className='w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center'>
        <img src={Logo} alt="Company Logo" className='w-full h-full object-cover'/>
      </div>
      <h1 className={`font-dm-serif ${isLightMode ? 'text-black' : 'text-white'} text-[26px] ml-4`}>Company Name</h1>
    </div>
    
  )
}

export default CompanyLogo