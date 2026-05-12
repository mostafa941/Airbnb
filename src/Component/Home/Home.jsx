import Card from "../Card/Card"
import "./Home.css"
import { useContext } from "react";
import { dataContext } from "../../Context/UserContext";

function Home() {
  let { listings, searchQuery, selectedCategory } = useContext(dataContext);

  const filteredListings = listings.filter((listing) => {
    const matchesCategory = selectedCategory === "All" || listing.category === selectedCategory;
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (listing.category && listing.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id='home' style={{ minHeight: "60vh", paddingBottom: "50px" }}>
      {filteredListings.length > 0 ? (
        filteredListings.map((listing) => (
          <Card 
            key={listing.id}
            image1={listing.image1} 
            image2={listing.image2} 
            image3={listing.image3} 
            title={listing.title} 
            price={listing.price} 
          />
        ))
      ) : (
        <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", height: "40vh", fontSize: "24px" }}>
          No listings found.
        </div>
      )}
    </div>
  )
}

export default Home;
