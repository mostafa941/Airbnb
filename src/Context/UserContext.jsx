import { createContext, useState, useEffect } from "react";
import house1 from "../assets/house.jpg";
import house2 from "../assets/housekichen.jpg";
import house3 from "../assets/houseliving.jpg";
import farmhouse from "../assets/farmhouse2.jpg";
import farmhouse1 from "../assets/farmhouse1.jpg";
import farmhouse2 from "../assets/farmhouse.jpg";
import flat from "../assets/roomhouse.avif";
import flat1 from "../assets/roomhouse1.avif";
import flat2 from "../assets/roomhouse3.avif";
import villa from "../assets/villa.jpg";
import villa1 from "../assets/villa1.jpg";
import villa2 from "../assets/villa3.jpg";
import mountain from "../assets/mountain.avif";
import mountain1 from "../assets/mountain1.avif";
import mountain2 from "../assets/mountain3.avif";
import huthouse from "../assets/huthouse.jpg";
import huthouse1 from "../assets/huthouse1.jpg";
import huthouse2 from "../assets/huthouse2.jpg";
import village from "../assets/village1.avif";
import village1 from "../assets/village2.avif";
import village2 from "../assets/village3.avif";
import room from "../assets/room.jpg";
import room1 from "../assets/room1.jpg";
import room2 from "../assets/room2.jpg";
import old from "../assets/old.avif";
import old1 from "../assets/old2.avif";
import old2 from "../assets/old3.avif";
import roomnew from "../assets/roomnew.avif";
import roomnew1 from "../assets/roomnew1.avif";
import roomnew2 from "../assets/roomnew2.avif";
import hut1 from "../assets/hut1.avif";
import hut2 from "../assets/hut2.avif";
import hut3 from "../assets/hut3.avif";
import ski from "../assets/ski.avif";
import ski1 from "../assets/ski1.avif";
import ski2 from "../assets/ski2.avif";

const initialListings = [
  { id: 1, image1: house1, image2: house2, image3: house3, title: "3BHK Villa in Jhansi", price: "40,000", category: "Houses" },
  { id: 2, image1: farmhouse, image2: farmhouse1, image3: farmhouse2, title: "1BHK Farmhouse in Lucknow", price: "60,000", category: "Farm House" },
  { id: 3, image1: ski, image2: ski1, image3: ski2, title: "1BHK flat in Manali", price: "60,000", category: "Trending" },
  { id: 4, image1: flat, image2: flat1, image3: flat2, title: "1BHK Modern Flat in Kanpur", price: "30,000", category: "Rooms" },
  { id: 5, image1: villa2, image2: villa, image3: villa1, title: "2BHK Modern Villa in Jhansi", price: "50,000", category: "Houses" },
  { id: 6, image1: mountain, image2: mountain1, image3: mountain2, title: "1BHK house in manali", price: "50,000", category: "Forest Houses" },
  { id: 7, image1: huthouse, image2: huthouse1, image3: huthouse2, title: "1BHK Hut house in Kasol", price: "70,000", category: "Cabins" },
  { id: 8, image1: village, image2: village1, image3: village2, title: "2BHK house in Jhansi", price: "30,000", category: "Houses" },
  { id: 9, image1: room, image2: room1, image3: room2, title: "1BHK flat in Jhansi", price: "20,000", category: "Rooms" },
  { id: 10, image1: old, image2: old1, image3: old2, title: "1BHK house in Manali", price: "40,000", category: "Trending" },
  { id: 11, image1: roomnew, image2: roomnew1, image3: roomnew2, title: "1BHK 2nd floor in Jhansi", price: "20,000", category: "Rooms" },
  { id: 12, image1: hut3, image2: hut2, image3: hut1, title: "1BHK house in Goa", price: "40,000", category: "Tent Houses" },
];

export let dataContext = createContext();

function UserContext({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [listings, setListings] = useState(initialListings);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) {
      return false; // Email already exists
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  const addNewListing = (listing) => {
    setListings([...listings, { id: Date.now(), ...listing }]);
  };

  let value = {
    user,
    login,
    signup,
    logout,
    listings,
    addNewListing,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory
  };

  return (
    <div>
      <dataContext.Provider value={value}>
        {children}
      </dataContext.Provider>
    </div>
  );
}

export default UserContext;
