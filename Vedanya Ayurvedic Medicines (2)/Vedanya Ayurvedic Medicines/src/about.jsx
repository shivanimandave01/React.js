function About(){
    return(
        <div>
        <div className="About">
            <div className="AboutMainBody">
                <div className="aboutmainbodytext">
                    <h1>About Us</h1>
                    <p>Rooted in Ayurveda. Powered by Nature.Built on Trust.</p>
                </div>
        </div>
        <div className="AboutAyurved">
            <h1 className="fw-bold">About Ojaswat Ayurved Pvt.Ltd.</h1>
            <p>Premium Ayurvedic Products & Row Honey Manufaturer in Maharashtra</p>
            <div className="cards">
                <div className="card">
                    <h3>Our Journey</h3>
                    <p>Ojaswat Ayurved Pvt.Ltd. is a trusted wellness brand rooted in the timeless science of Ayurveda.Based
                        Karad,District Satara(Maharashtra), we specialise in producing pure raw honey and authentic Ayurvedic products using ethical sourcing practices.<br></br>By combining traditional Ayurvedic Formulations with modern hygiene and qaulity stadards, we ensure that every product delivers natural nourishment,safty, and effectiveness.
                    </p>
                </div>
                <div className="card">
                    <h3>Our Philosophy</h3>
                    <p>We beleive true health begins with nature.Our mission is to preserve the purity of natural ingredients and deliver them in their most authentic form.<br></br>Every batch of honey and Ayurvedic formulation reflects transparency, sustainability, and a deep commitment to customer trust.</p>
                </div>
            </div>

        </div>
        
        </div>
        <h2 className="commit">Our Core Commitments</h2>
        <div className="commitments">
        <Commitments Name="100% Natural Ingredients" Info="Free from harmful chemicals and artificial additives, ensuring safe daily wellness"/>
        <Commitments Name="Unprocessed Raw Honey" Info="Rich in enzymes and antioxidants, preserving its natural nutitional benefits."/>
        <Commitments Name="Authentic Ayurveda" Info="Inspired by classical Ayurvedic principles for holistic health"/>
        <Commitments Name="Quality & Trasperancy " Info="Strict quality control with complete commitment to customer trust."/>
        </div>
        </div>
    );
    
}
function Commitments({Name,Info}) {
    return (
        <>
            <div className="commitments">
                <div className="card">
                    <h4>{Name}</h4>
                    <p>{Info}</p>
                </div>
        </div>
        </>
    );
}
export default About;