import { useState, useRef } from "react"
import heroBg from "@/assets/images/ContactHeroBg.png"
import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"
import Alert from "@/components/Alert"
import FullPageLoader from "@/components/FullPageLoader"
import Reveal from "@/components/Reveal"

function ContactPage() {
  const contactSectionRef = useRef<HTMLDivElement | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [alerts, setAlerts] = useState<{ id: number; message: string; type: "success" | "error" }[]>([])
  const addAlert = (message: string, type: "success" | "error") => {
    const id = Date.now()

    setAlerts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id))
    }, 3000)
  }

  const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  }
  const [formData, setFormData] = useState(initialFormData)

  const sendEmail = async () => {
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:5432/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: formData.email,
          subject: `${formData.name}: ${formData.subject}`,
          message: formData.message,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send email")
      }

      addAlert("Your message has been sent successfully!", "success")
      setFormData(initialFormData)

    } catch (error) {
      console.error("Error sending email:", error)
      addAlert("Failed to send your message. Please try again later.", "error")
    } finally {
      setIsLoading(false)
    }
  }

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
    {isLoading && <FullPageLoader />}
      <div className="fixed w-full z-50 flex flex-col-reverse items-center">
        {
          alerts.map((alert) => (
            <Alert key={alert.id} message={alert.message} type={alert.type} />
          ))
        }
      </div>
      <NavBar />
      <div
        className="min-h-screen bg-cover bg-center flex items-center p-6 sm:p-10 lg:p-32"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div>
            <div>
              <Reveal>
                <h1 className="font-dm-serif text-white text-[36px] lg:text-[64px]">Connect With Our Legal Team</h1>
              </Reveal>
              <Reveal delay={100}>
                <p className="font-dm-sans text-white text-[12px] lg:text-[1em] mt-2">We welcome inquiries and are committed to responding promptly and professionally.</p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <button onClick={handleScrollToContact} className="font-dm-sans text-white border border-white rounded-full px-10 py-4 mt-8">Contact us</button>
            </Reveal>
        </div>
        <p className="font-dm-sans absolute text-muted text-[12px] lg:text-[1em] bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
      </div>
      <div ref={contactSectionRef} className="min-h-screen px-6 py-12 bg-white flex flex-col items-center gap-16 lg:flex-row lg:justify-center lg:gap-32 lg:items-center">
        <form
          className="flex flex-col gap-6 w-full max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            sendEmail();
          }}
          method="post"
        >
          <Reveal delay={0}>
            <div className="flex flex-row gap-4">
              <div className="flex flex-col flex-1">
                <label htmlFor="name" className="font-dm-sans font-bold text-sm">
                  Your Name (required)
                </label>
                <input
                  className="border border-gray w-full h-10 p-2 mt-2"
                  id="name"
                  type="text"
                  autoComplete="off"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col flex-1">
                <label htmlFor="email" className="font-dm-sans font-bold text-sm">
                  Your Email (required)
                </label>
                <input
                  className="border border-gray w-full h-10 p-2 mt-2"
                  id="email"
                  type="email"
                  autoComplete="off"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col">
              <label htmlFor="subject" className="font-dm-sans font-bold text-sm">
                Subject
              </label>
              <input
                className="border border-gray h-10 p-2 mt-2"
                id="subject"
                type="text"
                autoComplete="off"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
              />
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex flex-col">
              <label htmlFor="message" className="font-dm-sans font-bold text-sm">
                Your Message
              </label>
              <textarea
                className="border border-gray p-2 mt-2"
                id="message"
                rows={8}
                autoComplete="off"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>
          </Reveal>

          <Reveal delay={300}>
            <button
              type="submit"
              className="w-full bg-[#7C692D] font-dm-sans font-bold text-white py-2"
            >
              Submit
            </button>
          </Reveal>
        </form>
        <Reveal delay={400} twStyle="w-full h-full max-w-md">
          <div className="w-full max-w-md aspect-square lg:aspect-[8/9] border border-black">

          </div>
        </Reveal>
      </div>
      <Footer />
    </>
  )
}

export default ContactPage