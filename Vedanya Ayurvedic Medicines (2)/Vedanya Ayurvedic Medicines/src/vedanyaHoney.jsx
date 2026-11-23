function HoneyInfo(){
    return(
            <div className="HoneyInfo">
           <div className="Infomainbody row align-items-center g-3">
            <div className="Name col-12 col-md-6">
                <h2>Vedanya Honey</h2>
                <h6>Pure • Natural • Unprocessed</h6>
            </div>
                <div className="card Name col-12 col-md-6">
                    <h4>🍯 100% Raw & Ayurvedic</h4>
                    <p>Ethically sourced honey crafted with purity,tradition and trust.</p>
            </div>
            </div>
            <div className="TypesHoney">

    <div className="Head">
        <h1>Pure • Natural • Unprocessed</h1>
        <p>Straight from nature, crafted with Ayurvedic wisdom.</p>
    </div>

    <div className="row g-4 justify-content-center">
        <HoneyTypes
            TypeName="Raw Honey"
            TypeInfo="Unprocessed and nutrient-rich honey collected from natural hives."/>

        <HoneyTypes
            TypeName="Infuse Honey"
            TypeInfo="Infused with natural herbs, fruits & spices like amla & cinnamon."/>

        <HoneyTypes
            TypeName="Herbal Honey"
            TypeInfo="Ayurvedic blends designed for immunity & digestion."/>

        <HoneyTypes
            TypeName="Choco Honey bites"
            TypeInfo="Healthy indulgence crafted with pure honey & premium ingredients."/>
    </div>
    </div>
    <Benefits/>
      <Whychoosecard/>

    </div>
    );
    
}
function HoneyTypes({TypeName,TypeInfo}){
    return(
        <div className="cardtypes col-12 col-sm-6 col-lg-3">
                <div className="card h-100">
                    <h3>{TypeName}</h3>
                    <p>{TypeInfo}</p>
                </div>
            </div>
    );
      
}

function Benefits() {
  return (
    <div className="BenefitsSection">
      <div className="Head">
        <h1>Nature Powered Honey Benefits</h1>
      </div>

      <div className="BenefitsGrid">
        <BenefitCard
          Name="Dry Fruits Honey"
          Problem="Low on energy during the day?"
          Solution="Natural sugars and healthy fats give a quick, clean energy boost."
        />

        <BenefitCard
          Name="Dried Fig Honey (Anjeer Honey)"
          Problem="Struggling with digestion or constipation?"
          Solution="Fiber-rich figs blended with honey to support a healthy gut."
        />

        <BenefitCard
          Name="Amla Honey"
          Problem="Worried about hair fall, dull skin, or frequent colds?"
          Solution="A dose of Vitamin C and antioxidants for a natural glow and strong immunity."
        />

        <BenefitCard
          Name="Cinnamon Honey"
          Problem="Blood sugar spikes or sluggish metabolism?"
          Solution="Cinnamon's natural compounds help balance sugar levels and boost metabolism."
        />

        <BenefitCard
          Name="Tulsi Honey"
          Problem="Seasonal cough or stress getting to you?"
          Solution="Tulsi's calming, antibacterial properties support respiratory health."
        />

        <BenefitCard
          Name="Jamun Honey"
          Problem="Managing sugar levels naturally?"
          Solution="Jamun is traditionally used to support healthy blood sugar and digestion."
        />

        <BenefitCard
          Name="Multiflora Honey (Forest Honey)"
          Problem="Looking for an all-purpose daily wellness honey?"
          Solution="A raw multi-source blend rich in enzymes for everyday immunity."
        />

      </div>
      
    </div>
  );
}

function BenefitCard({ Name, Problem, Solution }) {
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <h4>{Name}</h4>
        </div>
        <div className="flip-card-back">
          <p>
            <b>Problem:</b> {Problem}
          </p>
          <p>
            <b>Solution:</b> {Solution}
          </p>
        </div>
      </div>
    </div>
  );
}
function WhyChoose({image,Benefits}){
    return(
        <div className="Benefits col-12 col-sm-6 col-md-4">
            
        <div className="card">
            <span>{image}</span>
            <h5>{Benefits}</h5>
        </div>
    </div>
    );
    
}
function Whychoosecard(){
return(
  <div className="Whychoose">
  <h2>Why choose Vedanya Honey?</h2>
  <div className="row g-3 justify-content-center">
      <WhyChoose image="🍯" Benefits="Boosts Immunity Naturally"/>
      <WhyChoose image="🌿" Benefits="Rich in Antioxidants"/>
      <WhyChoose image="🫐" Benefits="Improves Digestion"/>
      <WhyChoose image="❌" Benefits="No Added Sugar"/>
      <WhyChoose image="🧴" Benefits="No Preservatives"/>
      <WhyChoose image="📜" Benefits="Inspired by Ayurveda"/>
  </div>
  </div>
);

}
export default HoneyInfo;
