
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


function HomePage() {
  return (
    <>
      <NavBar isLightMode={false} />
      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-end p-16"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <HeadlineBorder headlineText="Your Legal Matters Serve Serious Attention">
          Trusted legal counsel dedicated to protecting your rights and interests.
        </HeadlineBorder>
        <p className="font-dm-sans text-muted absolute bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
      </div>

      <div className="relative">
        <img src={homeIntroBg}
          alt="Introduction section background"
          className="w-full h-auto select-none pointer-events-none"
        />
        <div className="absolute top-0 w-full h-full p-32">
          <div className="relative ml-16 flex items-center">
            <img src={introHeadlineImg} alt="Introduction headline image" 
              className="border-6 w-1/3" 
              style={{ borderImage: "linear-gradient(360deg, #423A1F, transparent) 1" }} 
            />
            <div className="absolute left-[300px]">
              <h1 className="font-dm-serif w-[750px] text-white text-[64px] leading-tight">
                Dedicated to Delivering the Best Legal Experience
              </h1>
              <p className="font-dm-sans w-[550px] text-muted">
                We are committed to providing clear, reliable, and client-focused legal services with the highest professional standards.
              </p>
            </div>
          </div>
          <div className="mt-32">
            <h1 className="font-dm-serif text-accent text-[56px] mb-8">Practice Areas</h1>
            <div className="flex justify-between">
              <Card url={pa1} alt="Criminal Classes" title="Criminal Classes" children="We offer dedicated legal representation in criminal matters, protecting client rights and ensuring fair treatment at every stage of the legal process." />
              <Card url={pa2} alt="Legal Advisory" title="Legal Advisory" children="We provide professional legal adviceto assist clients in understanding their rights, obligations, and legal risks, supporting informed and compliant decision-making." />
              <Card url={pa3} alt="Tax Planning" title="Tax Planning" children="Our tax planning services help individuals and businesses manage tax obligations efficiently through lawful strategies that support financial stability and compliance." />
            </div>
          </div>
        </div>
      </div>
      <Footer isLightMode={false} />
    </>
    
  )
}

export default HomePage