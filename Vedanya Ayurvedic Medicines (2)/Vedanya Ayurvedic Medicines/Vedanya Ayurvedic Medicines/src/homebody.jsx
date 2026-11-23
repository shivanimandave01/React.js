
import { useEffect, useState } from "react";

import image1 from "./assets/images.png";
import image2 from "./assets/images2.png";
import image3 from "./assets/images 3.png";
import image from "./assets/MainBody.jpg";

function Hero() {

    const images = [image1, image2, image3];

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrentImage((previous) =>
                (previous + 1) % images.length
            );

        }, 6000);

        return () => clearInterval(timer);

    }, []);

    return (
        <>
            <section
                className="hero"
                style={{
                    backgroundImage: `url(${images[currentImage]})`
                }}
            >
                <div className="hero-content">

                    <h1>Vedanya Ayurveda</h1>

                    <p>
                        Pure • Natural • Ayurvedic
                    </p>

                    <button className="btn btn-success">
                        Explore Products
                    </button>

                </div>
            </section>

            <RunningNav />

            <Homebody image={image} />

            <div className="Brands">
                <h1>Our Brands</h1>
                <p>
                    Discover our premium Ayurvedic Product lines
                </p>
            </div>

            <Brands
                BrandName="Ganga Ayurvedic"
                productsName="Hair oils, Onion oil, Shikakai, Nachani Satwa & Natural wellness Products."
                ExploreButton="Explore Ganga Ayurvedic"
            />

            {/* TODO: fill in your second brand's real name/products here */}
            <Brands
                BrandName="Ganga Ayurvedic"
                productsName="Hair oils, Onion oil, Shikakai, Nachani Satwa & Natural wellness Products."
                ExploreButton="Explore Ganga Ayurvedic"
            />
            <div className="Inspire">
                <h1>
                🌿 Inspired by Ayurveda
            </h1>

            <p className="Textinspire">
                Ayurveda teaches us that true health comes from balance.
                At <i>Ojaswat Ayurved</i>, we blend ancient Ayurvedic
                wisdom with modern hygiene standards to create products
                that nourish your body naturally and holistically.
            </p>
            <Inspire inspire="Ancient Wisdom" inspiretext="we follow traditional Ayurvedic formulations passed down through generations."/>
            <Inspire inspire="Natural Ingredients" inspiretext="Carefully selected herbs and pure extracts."/>
            </div>
            
            
        </>
    );
}


function RunningNav() {

    return (
        <div className="runningLine">

            <div className="runningText">

                🌿 Welcome to Vedanya Ayurveda •
                Pure • Natural • Ayurvedic Products •
                Traditional Wisdom for Modern Life •

            </div>

        </div>
    );
}


function Homebody({ image }) {

    return (

        <div className="Homebody container-fluid row align-items-center g-4">

            <div className="Image col-12 col-md-6">

                <img
                    src={image}
                    alt="Vedanya Ayurveda"
                />

            </div>

            <div className="Text col-12 col-md-6">

                <h1>
                    Why Choose Vedanya?
                </h1>

                <h3>
                    100% Natural
                </h3>

                <p>
                    Pure & unprocessed honey sourced directly from trusted farms.
                </p>

                <h3>
                    Rich in Antioxidants
                </h3>

                <p>
                    Loaded with natural enzymes that support overall wellness.
                </p>

                <h3>
                    Boosts Immunity
                </h3>

                <p>
                    Improves digestion and strengthens immunity naturally.
                </p>

                <h3>
                    Ayurvedic Inspired
                </h3>

                <p>
                    Rooted in traditional Ayurvedic wisdom and purity.
                </p>

            </div>

        </div>
    );
}


function Brands({ BrandName, productsName, ExploreButton }) {

    return (

        <div className="Brandcards">

            <div className="card">

                <h2>{BrandName}</h2>

                <p>{productsName}</p>

                <button className="btn btn-success">
                    {ExploreButton}
                </button>

            </div>

        </div>

    );
}


function Inspire({ inspire, inspiretext }) {

    return (
            
            <div className="inspirebox">
                    <div className="card">

                    <h2>{inspire}</h2>

                    <p>{inspiretext}</p>

            </div>
            </div>
                
    );
}


export default Hero;
