import NavBar from "@/components/NavBar"
import HeadlineBorder from "@/components/HeadlineBorder"
import Footer from "@/components/Footer"
import Line from "@/components/Line"
import ImageWrapper from "@/components/ImageWrapper"
import Reveal from "@/components/Reveal"

// Image assets
import heroBg from "@/assets/images/AboutHeroBg.png"
import ceo from "@/assets/images/CEO.png"
import partner1 from "@/assets/images/partner1.png"
import partner2 from "@/assets/images/partner2.png"

const teamMembers = [
  {
    url: partner1,
    alt: "Partner1 Photo",
    title: "Unknown (Partner)",
  },
  {
    url: ceo,
    alt: "CEO Photo",
    title: "Unknown (CEO)",
  },
  {
    url: partner2,
    alt: "Partner2 Photo",
    title: "Unknown (Partner)",
  },
];

function AboutPage() {
  return (

    <div>
        <NavBar />
        <div
            className="min-h-screen bg-cover bg-center flex items-center justify-start p-6 sm:p-10 lg:p-16"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
          <Reveal twStyle="w-full h-full">
            <HeadlineBorder isRightAligned={false} size="large" headlineText="Committed to Integrity, Excellence, and Client Trust">
              We are a legal services firm dedicated to delivering reliable guidance and professional representation with a strong focus on client experience.
            </HeadlineBorder>
          </Reveal>
            <p className="font-dm-sans text-muted absolute bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
        </div>
        <div className="p-6 lg:p-12 bg-white">
          <div className="flex flex-col items-center gap-8 w-full">
            <div className="flex flex-col items-center">
              <Reveal delay={0}>
                <h1 className="font-dm-serif text-black text-[32px] lg:text-[48px] text-center mb-4 leading-none">
                  Meet Our<br />Expert Team
                </h1>
              </Reveal>

              <Reveal delay={100}>
                <Line />
              </Reveal>

              <Reveal delay={200}>
                <div className="w-full flex justify-center">
                  <p className="font-dm-sans text-black text-center text-[12px] lg:text-[14px] w-4/5 max-w-[500px] mt-4">
                    Our team of experienced legal professionals is dedicated to delivering reliable,
                    ethical, and client-focused legal services.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-evenly w-full max-w-5xl">
              {teamMembers.map((member, index) => (
                <Reveal key={member.title} delay={index * 100}>
                  <ImageWrapper
                    url={member.url}
                    alt={member.alt}
                    title={member.title}
                  />
                </Reveal>
              ))}
            </div>
          </div>
          
        </div>
        <Footer />
    </div>

  )
}

export default AboutPage