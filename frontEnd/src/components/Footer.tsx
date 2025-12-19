import CompanyLogo from "./CompanyLogo"

function Footer() {
  return (
    <footer className="bg-black py-12 px-32">
      <div className='grid grid-cols-2 gap-36 items-start mb-8'>
        <div>
          <h1 className='font-dm-serif text-white text-[32px] mb-4'>Office Opening Hours</h1>
          <dl className="text-muted text-[16px] grid grid-cols-2 gap-x-6 gap-y-2">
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
          <h1 className='font-dm-serif text-white text-[32px]'>Address</h1>
          <address className="not-italic">
            <h3 className="text-primary font-semibold">
              LAS VEGAS OFFICE
            </h3>
            <p className="text-muted">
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
      <CompanyLogo />
    </footer>
  )
}

export default Footer