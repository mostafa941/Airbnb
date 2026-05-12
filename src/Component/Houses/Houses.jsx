import "./Houses.css";
import hut1 from "../../assets/hut1.avif";
import hut2 from "../../assets/hut2.avif";
import hut3 from "../../assets/hut3.avif";
import village from "../../assets/village1.avif";
import village1 from "../../assets/village2.avif";
import village2 from "../../assets/village3.avif";
import villa from "../../assets/villa.jpg";
import villa1 from "../../assets/villa1.jpg";
import villa2 from "../../assets/villa3.jpg";
import house1 from "../../assets/house.jpg";
import house2 from "../../assets/housekichen.jpg";
import house3 from "../../assets/houseliving.jpg";
import Card from "../Card/Card";

function Houses() {

  return (
    <div id="houses">
      {/* Card 1 */}
      <Card
        image1={house1}
        image2={house2}
        image3={house3}
        title={"3BHK Villa in Jhansi"}
        price={"40,000"}
      />

      {/* Card 5 */}
      <Card
        image1={villa2}
        image2={villa}
        image3={villa1}
        title={"2BHK Modern Villa in Jhansi"}
        price={"50,000"}
      />

      {/* Card 8 */}
      <Card
        image1={village}
        image2={village1}
        image3={village2}
        title={"2BHK house in Jhansi"}
        price={"30,000"}
      />

      {/* Card 12 */}
      <Card
        image1={hut3}
        image2={hut2}
        image3={hut1}
        title={"1BHK house in Goa"}
        price={"40,000"}
      />

  
    </div>
  );
}

export default Houses;
