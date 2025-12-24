import NavBar from "@/components/NavBar"
import HeadlineBorder from "@/components/HeadlineBorder"
import ImageWrapper from "@/components/ImageWrapper"
import Footer from "@/components/Footer"

import heroBg from "@/assets/images/PracticeAreasHeroBg.png"
import pa1 from "@/assets/images/cases1Box.png"
import pa2 from "@/assets/images/cases2Box.png"
import pa3 from "@/assets/images/cases3Box.png"
import pa4 from "@/assets/images/Gemini_Generated_Image_4b78xr4b78xr4b78.png"
import pa5 from "@/assets/images/Gemini_Generated_Image_etwptletwptletwp.png"
import pa6 from "@/assets/images/Gemini_Generated_Image_zdeq31zdeq31zdeq.png"

function PracticeAreasPage() {
  return (
    <>
        <NavBar />
        <div
            className="min-h-screen bg-cover bg-center flex items-center p-6 sm:p-10 lg:p-16"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            <HeadlineBorder isRightAligned={false} size="small" headlineText="Our Practice Areas">
                We provide comprehensive legal services across key practice areas to meet the diverse needs of our clients.
            </HeadlineBorder>
            <p className="font-dm-sans text-muted absolute bottom-4 left-4">Disclaimer: This website is a fictional project created for portfolio and educational purposes only.<br/>It does not represent a real law firm and does not provide legal services.</p>
        </div>
        <div className="min-h-screen p-8 lg:p-16 bg-white flex justify-center items-center">
            <div className="w-full max-w-6xl flex flex-col items-center md:flex-row md:flex-wrap lg:items-stretch  md:justify-evenly gap-y-16 gap-x-8">
                <ImageWrapper url={pa1} alt="Criminal Classes" title="Criminal Classes" isPotrait={false}>
                    Strategic criminal defense focused on protecting your rights and interests.
                </ImageWrapper>
                <ImageWrapper url={pa2} alt="Legal Advisory" title="Legal Advisory" isPotrait={false}>
                    Practical legal advice for confident and compliant decision-making.
                </ImageWrapper>
                <ImageWrapper url={pa3} alt="Tax Planning" title="Tax Planning" isPotrait={false}>
                    Smart tax strategies designed to reduce risk and maximize efficiency.
                </ImageWrapper>
                <ImageWrapper url={pa4} alt="Litigation & Dispute Resolution" title="Litigation & Dispute Resolution" isPotrait={false}>
                    Strong representation in disputes with results-driven solutions.
                </ImageWrapper>
                <ImageWrapper url={pa5} alt="Employment & Labor Law" title="Employment & Labor Law" isPotrait={false}>
                    Clear guidance on workplace rights, obligations, and disputes.
                </ImageWrapper>
                <ImageWrapper url={pa6} alt="Corporate & Commercial Law" title="Corporate & Commercial Law" isPotrait={false}>
                    End-to-end legal support for modern businesses.
                </ImageWrapper>
            </div>
        </div>
        <Footer />
    </>
  )
}

export default PracticeAreasPage