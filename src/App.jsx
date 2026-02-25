import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <div className="nav">
        <div className="nav-logo border">
          <div className="logo"></div>
        </div>

        <div className="nav-address border">
          <p className="add-first">Deliver to</p>
          <div className="add-icon">
            <i className="fa-solid fa-location-dot"></i>
            <p className="add-second">Pakistan</p>
          </div>
        </div>

        <div className="nav-search">
          <select className="search-select">
            <option>All</option>
          </select>
          <input className="search-input" placeholder="Search Amazon" />
          <div className="search-icon">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>

        <div className="signin border">
          <p>
            <span>Hello, sign in</span>
          </p>
          <p className="nav-second">Account & Lists</p>
        </div>

        <div className="nav-return border">
          <p>
            <span>Returns</span>
          </p>
          <p className="nav-second">& Orders</p>
        </div>

        <div className="nav-cart border">
          <i className="fa-solid fa-cart-shopping"></i>
          Cart
        </div>
      </div>

      {/* ===== PANEL ===== */}
      <div className="panel">
        <div className="panel-all border">
          <i className="fa-solid fa-bars"></i>
          All
        </div>

        <div className="panel-option border">
          <p>Today's Deals</p>
          <p>Prime Video</p>
          <p>Registry</p>
          <p>Gift Cards</p>
          <p>Customer Service</p>
          <p>Sell</p>
        </div>

        <div className="panel-deals border">Shop Deals In Electronics</div>
      </div>

      {/* ===== HERO ===== */}
      <div className="hero-sec">
        <div className="hero-msg">
          <p>
            You are on amazon.com. You can also shop on Amazon Pakistan for
            millions of products with fast local delivery.
            <a href="#"> Click here to go to amazon.in</a>
          </p>
        </div>
      </div>

      {/* ===== SHOP SECTION ===== */}
      <div className="shop-sec">
        {[
          "Clothes",
          "Health & Personal Care",
          "Furniture",
          "Electronics",
          "Beauty Picks",
          "Pet Care",
          "New Arrival In Toys",
          "Discover Fashion Trends",
        ].map((title, i) => (
          <div key={i} className="box">
            <div className="box-content">
              <h2>{title}</h2>
              <div
                className="box-img"
                style={{
                  backgroundImage: `url('/box${i + 1}_image.jpg')`,
                }}
              ></div>
              <p>See More</p>
            </div>
          </div>
        ))}
      </div>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="foot-panel1">Back to Top</div>

        <div className="foot-panel2">
          {[1, 2, 3, 4].map((u) => (
            <ul key={u}>
              <p>Get to Know Us</p>
              <a>Careers</a>
              <a>About Amazon</a>
              <a>Investor Relations</a>
              <a>Amazon Devices</a>
              <a>Amazon Science</a>
            </ul>
          ))}
        </div>

        <div className="foot-panel3">
          <div className="logo"></div>
        </div>

        <div className="foot-panel4">
          <div className="pages">
            <a>Conditions of Use</a>
            <a>Privacy Notice</a>
            <a>Your Ads Privacy Choices</a>
          </div>

          <div className="copyright">
            © 1996-2026 Amazon.com, Inc. or its affiliates
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;