import HoneywithFigs from "./assets/Dried fig and Dates.png"
import RawHoney from "./assets/Raw Honey.png"
import vedanya_honey_bottle from "./assets/vedanya_honey_bottle.png"
import vedanya_honey_cinnamon_jar from "./assets/vedanya_honey_cinnamon_jar.png"
import vedanya_choco_honey_bites from "./assets/vedanya_choco_honey_bites.png"
const productList = [
  {
    id: 1,
    name: "Honey with Figs & Dates",
    desc: "A naturally sweet, nourishing blend of honey with dried figs and dates.",
    image: HoneywithFigs,
  },
  {
    id: 2,
    name: "Raw Forest Honey",
    desc: "Pure, unprocessed honey collected straight from natural hives.",
    image: RawHoney,
  },
  {
    id: 3,
    name: "Amla Infused Honey",
    desc: "Honey infused with amla for a natural boost of Vitamin C.",
    image: vedanya_honey_bottle,
  },
  {
    id: 4,
    name: "Cinnamon Honey",
    desc: "A warm, spiced honey blend that supports healthy metabolism.",
    image: vedanya_honey_cinnamon_jar,
  },
  {
    id: 5,
    name: "Choco Honey Bites",
    desc: "Indulgent honey-inspired chocolate bites in a premium gift-ready box.",
    image: vedanya_choco_honey_bites,
  },
  {
    id: 6,
    name: "Multiflora (Forest) Honey",
    desc: "A raw, multi-source blend rich in natural enzymes.",
    image: HoneywithFigs,
  },
];

function Product() {
  return (
    <div className="product">
      <div className="Infomainbody">
        <div className="Name">
          <h2>Vedanya Honey</h2>
          <h6>Pure • Natural • Unprocessed</h6>
        </div>
        <div className="cardName">
          <h4>🌿 Authentic & Trusted</h4>
          <p>Premium Ayurvedic and natural products crafted with purity and tradition.</p>
        </div>
      </div>

      <Products />
    </div>
  );
}

function Products() {
  return (
    <div className="productbody">
      <h1>Natural & Ayurvedic Range</h1>
      <div className="line"></div>
      <div className="products-grid row g-4 justify-content-center container">
        {productList.map((p) => (
          <div className="col-12 col-sm-6 col-lg-4" key={p.id}>
            <div className="card h-100">
              <img src={p.image} className="card-img-top" alt={p.name} />
              <div className="productInfo card-body">
                <h2 className="h5">{p.name}</h2>
                <p>{p.desc}</p>
                <button className="btn">Add to cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
