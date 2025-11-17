
import React from "react";
import "./App.css"
import { FaLocationDot } from "react-icons/fa6";
import { FaAppStoreIos } from "react-icons/fa";
import { FaGooglePlay } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaWifi } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { GiBrainFreeze } from "react-icons/gi";
import { FaBatteryQuarter } from "react-icons/fa";
export default function App() {
    const properties = [
    {
      id: 1,
      price: '₹ 7,000',
      period: 'onwards/month',
      title: 'Spazio Co-Living PG/Hostels',
      location: 'Raj Nagar, Bangalore',
      facilities: ['AC', 'WiFi', '25 More'],
      image: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    },
    {
      id: 2,
      price: '₹ 9,000',
      period: 'onwards/month',
      title: 'VVS Homes Tranquil PG for...',
      location: 'JP Nagar, Bangalore',
      facilities: ['AC', 'WiFi', '26 More'],
      image: 'https://images.pexels.com/photos/34733608/pexels-photo-34733608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    },
    {
      id: 3,
      price: '₹ 5,500',
      period: 'onwards/month',
      title: 'Sri Maye Aura PG for Men/H...',
      location: 'Raj Nagar, Bangalore',
      facilities: ['AC', 'WiFi', '23 More'],
      image: 'https://images.pexels.com/photos/34715709/pexels-photo-34715709.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    }
  ]
  const categories = [
    {
      title: 'Budget friendly',
      image: 'https://images.pexels.com/photos/34733202/pexels-photo-34733202.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    },
    {
      title: 'WiFi Included',
      image: 'https://images.pexels.com/photos/14738320/pexels-photo-14738320.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    },
    {
      title: 'Meals Included',
      image: 'https://images.pexels.com/photos/34667259/pexels-photo-34667259.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    }
  ];

  const features = [
    {
      title: 'Single Rooms',
      image: 'https://images.pexels.com/photos/6800946/pexels-photo-6800946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    },
    {
      title: 'For Professionals',
      image: 'https://images.pexels.com/photos/4050423/pexels-photo-4050423.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    }
  ]
  const stats = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      number: '20K+',
      title: 'Verified Listings',
      description: 'Choose from thousands of verified PG homes, Single room on a shared one, and have your pick!'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01.99L12 11l-1.99-2.01A2.5 2.5 0 0 0 8 8H5.46c-.8 0-1.54.37-2.01.99L1.5 16H4v6h2v-6h2l2-2.5L12 16h2v6h2z"/>
        </svg>
      ),
      number: '75,000+',
      title: 'Unique Monthly Users',
      description: 'Trust us to find the right tenant for you as we have the reach that most other platforms do not.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5-9H19V1h-2v1H7V1H5v1H4.5C3.11 2 2 3.11 2 4.5v15C2 20.89 3.11 22 4.5 22h15c1.39 0 2.5-1.11 2.5-2.5v-15C22 3.11 20.89 2 19.5 2z"/>
        </svg>
      ),
      number: '300+',
      title: 'Data Points Per PG',
      description: 'We collect the highest number of data points in the industry before we list a PG on the platform.'
    }
  ]
  const cities = ["Bangalore", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune", "Kolkata", "Noida", "Gurgaon"];
  const featured = new Array(8).fill(0).map((_, i) => ({
    id: i + 1,
    title: `${2 + (i % 3)} BHK Apartment`,
    loc: `Sector ${10 + i}, ${cities[i % cities.length]}`,
    price: `${40 + i * 5} L`,
    area: `${900 + i * 120} sqft`,
  }));
  const agents = new Array(8).fill(0).map((_, i) => ({
    id: i + 1,
    name: `Agent ${i + 1}`,
    reviews: `${10 + i * 3}`,
  }));
  const popularAreas = ["Koramangala", "Whitefield", "Hebbal", "Indiranagar", "Jayanagar", "MG Road", "Banashankari"];

  return (
    <div className="mb-root">
   
      

      {/* HEADER / TOPBAR */}
      <div className="mb-topbar">
        <div className="container">
          <div className="mb-logo">
            <div className="brand">magicbricks     <select className="Select">
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select></div>
           
           
          </div>

          <div>
           
             <div className="nav-right">
            <button className="btn btn-secondary">Login</button>
            <button className="btn btn-primary">Post Property</button>
          </div>
          </div>
        </div>
      </div>
       <div className="header-bootem">
              <ul className="nav-menu">
              <li><a href="#" className="nav-link">Buy</a></li>
              <li><a href="#" className="nav-link">Rent</a></li>
              <li><a href="#" className="nav-link">New Projects</a></li>
              <li><a href="#" className="nav-link active">PG</a></li>
              <li><a href="#" className="nav-link">Plot</a></li>
              <li><a href="#" className="nav-link">Commercial</a></li>
              <li><a href="#" className="nav-link">Post Free Property Ad</a></li>
            </ul>
          
         
            </div>

     {/* SEARCH HERO SECTION */}
<section className="hero-search">
  <div className="hero-bg"></div>

  <div className="hero-content container">
    <h2 className="hero-title">Find a home away from home</h2>

    {/* Navigation Tabs */}
    <div className="hero-tabs">
      <button className="tab active">Buy</button>
      <button className="tab">Rent</button>
      <button className="tab">magicHomes</button>
      <button className="tab">PG</button>
      <button className="tab">Plot</button>
      <button className="tab">Commercial</button>
      <button className="tab">Post Free Property Ad</button>
    </div>

    {/* Search Bar */}
    <div className="hero-search-bar">
      <FaLocationDot />
      <select>
        <option>Bangalore</option>
        <option>Mumbai</option>
        <option>Delhi</option>
      </select>

      <select>
        <option>Occupaies</option>
        <option>Flat +2</option>
        <option>Flat +3</option>
      </select>

      <select>
        <option>Budget</option>
        <option>50-80 Lac</option>
        <option>80 Lac - 1 Cr</option>
      </select>

      <button className="search-btn">
        <FaSearch /> Search
      </button>
    </div>
  </div>

  {/* Right Side Image */}
  <div className="hero-right-image">
    
  </div>
</section>


      {/* HERO */}
      <section className="mb-hero">
        <div className="container">
          <div className="hero-grid">
       

          </div>

          {/* small cards strip */}
          <div className="mb-strip" >
            
              <div className="mb-card" >
                <div className="card-img-1" id="card-img">
                 <div className="card-text">
                  <h4>Student Friendly PG</h4>
                  <p>Explore <FaArrowRight /></p>
                </div>
                </div>
                
              </div>
              
              <div className="card-img-2"  id="card-img">
                 <div className="card-text">
                  <h4>PG of Girls</h4>
                  <p>Explore <FaArrowRight /></p>
                </div>
                </div>
                <div className="card-img-3"  id="card-img">
                 <div className="card-text">
                  <h4>PG of Boy</h4>
                  <p>Explore <FaArrowRight /></p>
                </div>
                </div>
                  <div className="card-img-4"  id="card-img">
                 <div className="card-text">
                  <h4>Hostel Of Girls</h4>
                  <p>Explore <FaArrowRight /></p>
                </div>
                </div>
            
          </div>
        </div>
      </section>

   <div className="Feature">
    {/*states*/}
   
     <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">
                {stat.icon}
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{stat.number}</h3>
                <h4 className="stat-title">{stat.title}</h4>
                <p className="stat-description">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

       {/* POPULAR PROPERTIES */}
      <section className="mb-popular container">
        <h3 style={{marginBottom:12}} className="prop-head">Featured PG in Bangalore</h3>
        <div className="grid">
         <div className="prop-card" >
              <div className="prop-media">
                
              </div>
              <div className="prop-body">
                <h5>Sri Vasavi Elite Co-living PG/Hostel</h5> <div  className="price"><h2>156</h2></div>
                <div className="prop-meta">Key Facility<FaWifi /><GiBrainFreeze /><FaBatteryQuarter /></div>
                <div ></div>
              </div>
            </div>
             <div className="prop-card" >
              <div className="prop-media-1">
                
              </div>
              <div className="prop-body">
                <h5>Sri Vasavi Luxury PG For Gents/Hoste</h5> <div  className="price"><h2>156</h2></div>
                <div className="prop-meta">Key Facility<FaWifi /><GiBrainFreeze /><FaBatteryQuarter /></div>
               
              </div>
            </div>
        </div>
      </section>
   </div>
 <section className="handpicked-section">
      <div className="container">
        <div className="handpicked-content">
          <div className="handpicked-left">
            <h2 className="handpicked-title">
              Explore our<br />
              <span className="handpicked-highlight">Handpicked</span><br />
              <span className="handpicked-brand">collection</span> PG Home
            </h2>
            <div className="handpicked-nav">
              <button className="handpicked-nav-btn active">Sell</button>
              <button className="handpicked-nav-btn">Home Loans</button>
              <button className="handpicked-nav-btn">Home Interiors</button>
              <button className="handpicked-nav-btn">MB Advice</button>
              <button className="handpicked-nav-btn">Help</button>
            </div>
            <div className="handpicked-categories">
              <div className="handpicked-category">
                <span>of PG Homes</span>
              </div>
            </div>
          </div>
          <div className="handpicked-right">
            <div className="handpicked-grid">
            {categories.map((category, index) => (
  <div key={index} className="handpicked-card">
    <img src={category.image} alt={category.title} />
    <div className="handpicked-card-overlay">
      <h3>{category.title}</h3>
    </div>
  </div>
))}

            </div>
            <div className="handpicked-bottom">
              {features.map((feature, index) => (
                <div key={index} className="handpicked-feature">
                  <img src={feature.image} alt={feature.title} />
                  <div className="handpicked-feature-overlay">
                    <h4>{feature.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
<section className="section section-white"  style={{background:"lightgrey"}}>
      <div className="container">
        <h2 className="section-title">Popular PG Homes in Bangalore</h2>
        <div className="popular-grid">
          {properties.map((property) => (
            <div key={property.id} className="popular-card">
              <div className="popular-image">
                <img src={property.image} alt={property.title} />
              </div>
              <div className="popular-content">
                <div className="popular-price">
                  <span className="price">{property.price}</span>
                  <span className="period">{property.period}</span>
                </div>
                <h3 className="popular-title">{property.title}</h3>
                <p className="popular-location">{property.location}</p>
                <div className="popular-facilities">
                  {property.facilities.map((facility, index) => (
                    <span key={index} className="facility-tag">{facility}</span>
                  ))}
                </div>
                <button className="btn btn-primary popular-btn">Contact Owner</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  


 

    <section className="section section-gray" style={{background:"lightgrey"}}>
      <div className="container">
        <h2 className="section-title">PG Homes with Wi-Fi</h2>
        <div className="wifi-grid">
          {properties.map((property) => (
            <div key={property.id} className="wifi-card">
              <div className="wifi-image">
                <img src={property.image} alt={property.title} />
              </div>
              <div className="wifi-content">
                <div className="wifi-price">
                  <span className="price">{property.price}</span>
                  <span className="period">{property.period}</span>
                </div>
                <h3 className="wifi-title">{property.title}</h3>
                <p className="wifi-location">{property.location}</p>
                <div className="wifi-facilities">
                  {property.facilities.map((facility, index) => (
                    <span key={index} className="facility-tag">{facility}</span>
                  ))}
                </div>
                <button className="btn btn-primary wifi-btn">Contact Owner</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    
  

 

      {/* Large footer / mega links */}
      <footer className="mb-footer">
        <div className="container">
          <div className="footer-top" style={{display:"flex",gap:20,alignItems:"flex-start"}}>
            <div className="footer-about">
              <h3 style={{marginTop:0}}>About Magicbricks</h3>
              <p style={{color:"var(--muted)"}}>As the largest platform connecting property buyers and sellers, Magicbricks provides curated listings, trusted agents and a full-stack property experience.</p>

              <div style={{display:"flex",gap:10,marginTop:12,alignItems:"center"}}>
                <div className="app-badges">
                  <div style={{display:"inline-block",height:36,width:120,background:"#111",color:"#fff",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}><FaGooglePlay />Google Play</div>
                  <div style={{display:"inline-block",height:36,width:120,background:"#111",color:"#fff",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}><FaAppStoreIos />App Store</div>
                </div>

                <div >
                  <div  />
                  <div  />
                  <div />
                </div>
              </div>
            </div>

            <div className="footer-network">
              <h4>Properties in India</h4>
              <div style={{display:"block",flexDirection:"column",gap:6}}>
                <a href="/" >Property in New Delhi</a>
                <a href="/" >Property in Mumbai</a>
                <a href="/" >Property in Chennai</a>
                <a href="/" >Property in Pune</a>
              </div>
            </div>

            <div style={{flex:1}}>
              <h4 style={{marginTop:0}}>New Projects</h4>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                <a href="/" style={{color:"#333",textDecoration:"none"}}>New Projects in Delhi</a>
                <a href="/" style={{color:"#333",textDecoration:"none"}}>New Projects in Mumbai</a>
                <a href="/" style={{color:"#333",textDecoration:"none"}}>New Projects in Bangalore</a>
              </div>
            </div>
          </div>

          <div className="footer-grid" style={{marginTop:18}}>
            <div>
              <h4>Property Services</h4>
              <a href="/">Home Loan</a><br/>
              <a href="/">Interior</a><br/>
              <a href="/">Legal</a>
            </div>
            <div>
              <h4>Quick Links</h4>
              <a href="/">Sitemap</a><br/>
              <a href="/">Terms & Conditions</a><br/>
              <a href="/">Privacy Policy</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="/">About Us</a><br/>
              <a href="/">Careers</a><br/>
              <a href="/">Contact</a>
            </div>
          </div>

          <div className="footer-links" style={{marginTop:18 , background:"grey"}}>
            <a href="/">Sitemap</a>
            <a href="/">Terms & Conditions</a>
            <a href="/">Privacy Policy</a>
            <a href="/">Blog</a>
            <a href="/">Careers</a>
            <a href="/">Testimonials</a>
            <a href="/">Help Center</a>
            <a href="/">Buy Services</a>
            <a href="/">News</a>
          </div>

          <div className="footer-disclaimer">
            <p>Disclaimer: Magicbricks Realty Services Limited is only an intermediary offering its platform to advertise properties of Seller for a Customer/Buyer/User coming on its Website and is not and cannot be a party to or privy to or control in any manner any transactions between the Seller and the Customer/Buyer/User. All the offers and discounts on this Website have been extended by Read more.</p>
          </div>
        </div>
      </footer>
    </div>
  );
  }