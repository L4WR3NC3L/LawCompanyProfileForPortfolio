import NavBar from "@/components/NavBar"
import HeadlineBorder from "@/components/HeadlineBorder"

import heroBg from "@/assets/images/AboutHeroBg.png"

function AboutPage() {
  return (

    <div>
        <NavBar />
        <div
            className="min-h-screen bg-cover bg-center flex items-center justify-end pr-16"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            <HeadlineBorder />
            <p className="text-muted absolute bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
        </div>
        <div className="min-h-screen">

        </div>

    </div>

  )
}

export default AboutPage