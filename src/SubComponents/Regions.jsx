import React from 'react'

const Regions = () => {
  return (
    <>
      <section id='regions'>
        <h1>EXPLORE OUR EXCLUSIVE REGIONS</h1>
        <p>Discover the perfect blend of serene mountains and breathtaking coastlines. Experience luxury living in nature’s finest landscapes.</p>
        <div className="region_container">
        <div className="card">
         <img src="/region1.jpg" alt="mountains" />
         <h2>Mountains</h2>
         <p><span>90</span> Properties</p> 
        </div>
        <div className="card">
        <img src="/region2.jpg" alt="coastline" />
        <h2 style={{ color: "black", fontSize: "60px", fontWeight: "bold" }}>
              Coastline
            </h2>
            <p style={{ color: "black", fontSize: "32px" }}>
              <span style={{ fontWeight: "bold" }}>52</span> Properties
            </p>
 
        </div>
        </div>
        </section> 
    </>
  )
}

export default Regions
