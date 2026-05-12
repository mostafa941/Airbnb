import { IoMdAddCircleOutline } from "react-icons/io";
import "./Listing.css";
import { useContext, useState, useEffect } from "react";
import { dataContext } from "../../Context/UserContext";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Listing() {
  const { user, addNewListing } = useContext(dataContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [loc, setLoc] = useState("");
  const [category, setCategory] = useState("Houses");
  const [img1, setImg1] = useState(null);
  const [img2, setImg2] = useState(null);
  const [img3, setImg3] = useState(null);

  useEffect(() => {
    if (!user) {
      toast.error("You must be logged in to add a listing", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;
    
    if (img1 && img2 && img3) {
      addNewListing({
        title,
        price,
        category,
        image1: URL.createObjectURL(img1),
        image2: URL.createObjectURL(img2),
        image3: URL.createObjectURL(img3)
      });
      
      toast.success("Listing added successfully", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
      });
      
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  };

  if (!user) {
    return (
      <div id="listing">
        <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Redirecting to login...</h2>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div id="listing">
      <form onSubmit={handleSubmit} action="">
        <span className="listingtitle">Add Your Listing</span>
        <div className="list">
          <label htmlFor="title">Title</label>
          <input type="text" id="title" required onChange={(e) => setTitle(e.target.value)} value={title} />
        </div>
        <div className="list">
          <label htmlFor="desc">Description</label>
          <textarea id="desc" onChange={(e) => setDesc(e.target.value)} value={desc}></textarea>
        </div>
        <div className="list">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}>
            <option value="Trending">Trending</option>
            <option value="Houses">Houses</option>
            <option value="Rooms">Rooms</option>
            <option value="Farm House">Farm House</option>
            <option value="Tent Houses">Tent Houses</option>
            <option value="Cabins">Cabins</option>
            <option value="Shops">Shops</option>
            <option value="Forest Houses">Forest Houses</option>
          </select>
        </div>
        <div className="list">
          <label htmlFor="img1">Image 1</label>
          <input type="file" id="img1" required onChange={(e) => setImg1(e.target.files[0])} />
        </div>
        <div className="list">
          <label htmlFor="img2">Image 2</label>
          <input type="file" id="img2" required onChange={(e) => setImg2(e.target.files[0])} />
        </div>
        <div className="list">
          <label htmlFor="img3">Image 3</label>
          <input type="file" id="img3" required onChange={(e) => setImg3(e.target.files[0])} />
        </div>
        <div className="list">
          <label htmlFor="price">Price</label>
          <input type="text" id="price" required onChange={(e) => setPrice(e.target.value)} value={price} />
        </div>
        <div className="list">
          <label htmlFor="loc">Location</label>
          <input type="text" id="loc" required onChange={(e) => setLoc(e.target.value)} value={loc} />
        </div>
        <button id="listbtn">Add <IoMdAddCircleOutline/></button>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Listing;
