import { useRef } from "react"

import heroBg from "@/assets/images/ContactHeroBg.png"
import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"

function ContactPage() {
  const contactSectionRef = useRef<HTMLDivElement | null>(null)

  const handleScrollToContact = () => {
    console.log(contactSectionRef.current)
  if (contactSectionRef.current) {
    contactSectionRef.current.scrollIntoView({
      behavior: "smooth",
    })
  }
}

  return (
    <>
      <NavBar />
      <div
        className="min-h-screen bg-cover bg-center flex items-center p-32"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div>
            <div>
                <h1 className="font-dm-serif text-white text-[48px]">Connect With Our Legal Team</h1>
                <p className="font-dm-sans text-white mt-2">We welcome inquiries and are committed to responding promptly and professionally.</p>
            </div>
            <button onClick={handleScrollToContact} className="font-dm-sans text-white border border-white rounded-full px-10 py-4 mt-8">Contact us</button>
        </div>
        <p className="font-dm-sans text-muted absolute bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
      </div>
      <div ref={contactSectionRef} className="min-h-screen p-6 bg-white flex justify-center gap-32 items-center">
        <form className="flex flex-col gap-6 w-full max-w-md" action="" method="post">
            <div className="flex flex-row gap-4">
                <div className="flex flex-col flex-1">
                    <label htmlFor="name" className="font-dm-sans font-bold text-sm">Your Name (required)</label>
                    <input className="border border-gray w-full h-8 mt-2" id="name" type="text" />
                </div>
                <div className="flex flex-col flex-1">
                    <label htmlFor="email" className="font-dm-sans font-bold text-sm">Your Email (required)</label>
                    <input className="border border-gray w-full h-8 mt-2" id="email" type="email" />
                </div>
            </div>
            <div className="flex flex-col">
                <label htmlFor="subject" className="font-dm-sans font-bold text-sm">Subject</label>
                <input className="border border-gray h-8 mt-2" id="subject" type="text" />
            </div>
            <div className="flex flex-col">
                <label htmlFor="message" className="font-dm-sans font-bold text-sm">Your Message</label>
                <textarea className="border border-gray mt-2" id="message" rows={8}></textarea>
            </div>
            <button className="bg-[#7C692D] font-dm-sans font-bold text-white py-2">Submit</button>
        </form>
        <div className="w-[350px] h-[400px] border border-black">

        </div>
      </div>
      <Footer />
    </>
  )
}

export default ContactPage