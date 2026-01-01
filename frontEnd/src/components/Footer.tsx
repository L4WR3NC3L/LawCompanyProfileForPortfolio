import CompanyLogo from "./CompanyLogo"
import Reveal from "./Reveal";

interface FooterProps {
  isLightMode?: boolean;
}

function Footer({ isLightMode=true }: FooterProps) {
  return (
    <footer className={`py-6 px-8 lg:py-12 lg:px-32 ${isLightMode ? 'bg-[#EFEFEF]' : 'bg-black'}`}>
      <Reveal>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-36 items-start mb-8'>
          <div>
            <h1 className={`font-dm-serif ${isLightMode ? 'text-black' : 'text-white'} text-[32px] mb-4`}>Office Opening Hours</h1>
            <dl className={`font-dm-sans text-[14px] lg:text-[16px] grid grid-cols-2 gap-x-2 lg:gap-x-6 gap-y-2 ${isLightMode ? 'text-black' : 'text-muted'}`}>
              <dt>Monday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt>Tuesday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt>Wednesday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt>Thursday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt>Friday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt>Saturday</dt><dd>08.00 AM – 05.00 PM</dd>
              <dt className="text-primary">Sunday</dt><dd className="text-primary">Closed</dd>
            </dl>
          </div>
          <div>
            <h1 className={`font-dm-serif ${isLightMode ? 'text-black' : 'text-white'} text-[32px] mb-4`}>Address</h1>
            <address className="font-dm-sans not-italic">
              <h3 className="text-primary font-semibold">
                LAS VEGAS OFFICE
              </h3>
              <p className={`${isLightMode ? 'text-black' : 'text-muted'}`}>
                5587 S. Eastern Ave.<br />
                Suite 123 Las Vegas, Nevada 234668
              </p>
              <a
                href="tel:123012345678"
                className="block text-primary text-[24px] font-semibold hover:text-accent transition"
              >
                (123) 012-345678
              </a>
            </address>
          </div>
        </div>
        <CompanyLogo isLightMode={isLightMode} />
      </Reveal>
    </footer>
  )
}

export default Footer