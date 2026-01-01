
import NavBar from "@/components/NavBar"
import HeadlineBorder from "@/components/HeadlineBorder"
import Card from "@/components/Card"

// Image assets
import heroBg from "@/assets/images/HomeHeroBg.png"
import homeIntroBg from "@/assets/images/HomeIntroBg.png"
import introHeadlineImg from "@/assets/images/lawyerAndClientDark.png"
// Practice area images
import pa1 from "@/assets/images/cases1Box.png"
import pa2 from "@/assets/images/cases2Box.png"
import pa3 from "@/assets/images/cases3Box.png"
import Footer from "@/components/Footer"
import Reveal from "@/components/Reveal"


function HomePage() {
  return (
    <>
      <NavBar isLightMode={false} />
      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-center lg:justify-end p-6 sm:p-10 lg:p-16"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <Reveal twStyle="w-full h-full">
          <HeadlineBorder headlineText="Your Legal Matters Serve Serious Attention">
            Trusted legal counsel dedicated to protecting your rights and interests.
          </HeadlineBorder>
        </Reveal>
        <p className="font-dm-sans absolute text-muted text-[12px] lg:text-[1em] bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
      </div>

      <div className="relative bg-cover bg-center" style={{ backgroundImage: `url(${homeIntroBg})` }}>
        <div className="min-h-screen p-8 lg:p-32">
          
            <div className="relative lg:ml-16 flex mb-16 items-center justify-center lg:justify-start">
              <div className="aspect-[2/3] max-w-[280px] lg:w-1/2">
                <Reveal>
                  <img
                    src={introHeadlineImg}
                    alt="Introduction headline image"
                    className="w-full h-full object-cover border-6"
                    style={{ borderImage: "linear-gradient(360deg, #423A1F, transparent) 1" }}
                  />
                </Reveal>
              </div>
              <div className="absolute lg:relative lg:-translate-x-8 flex flex-col items-center lg:items-start ">
                <Reveal delay={100}>
                  <h1 className=" font-dm-serif text-center lg:text-left max-w-[350px] lg:max-w-[750px] text-white text-[36px] lg:text-[64px] leading-tight">
                    Dedicated to Delivering the Best Legal Experience
                  </h1>
                </Reveal>
                <Reveal delay={200}>
                  <p className=" font-dm-sans text-center lg:text-left max-w-[350px] lg:max-w-[550px] text-[12px] text-muted">
                    We are committed to providing clear, reliable, and client-focused legal services with the highest professional standards.
                  </p>
                </Reveal>
              </div>
            </div>
          <div>
            <Reveal>
              <h1 className="font-dm-serif text-accent text-[32px] lg:text-[56px] mb-4">Practice Areas</h1>
            </Reveal>
            <div className="flex justify-center">
              <div className="w-full max-w-5xl flex flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-evenly gap-y-16 gap-x-8">
                {[
                  {url: pa1, alt: "Criminal Classes", title: "Criminal Classes", children: "We offer dedicated legal representation in criminal matters, protecting client rights and ensuring fair treatment at every stage of the legal process."},
                  {url: pa2, alt: "Legal Advisory", title: "Legal Advisory", children: "We provide professional legal advice to assist clients in understanding their rights, obligations, and legal risks, supporting informed and compliant decision-making."},
                  {url: pa3, alt: "Tax Planning", title: "Tax Planning", children: "Our tax planning services help individuals and businesses manage tax obligations efficiently through lawful strategies that support financial stability and compliance."}
                ].map((cardData, index) => (
                  <Reveal key={index} delay={index * 150}>
                    <Card url={cardData.url} alt={cardData.alt} title={cardData.title} children={cardData.children} />
                  </Reveal>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </div>

      <Footer isLightMode={false} />
    </>
    
  )
}

export default HomePage