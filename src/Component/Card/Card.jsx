import "./Card.css";
import { useState } from "react";

function Card({image1 , image2 , image3 , title , price}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = [image1, image2, image3].filter(Boolean);

  const openModal = (idx) => {
    setCurrentIdx(idx);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const prevImg = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <div className="card">
          <div className="images">
              <img src={image1} alt="house" onClick={() => openModal(0)} />
              <img src={image2} alt="housekichen" onClick={() => openModal(1)} />
              <img src={image3} alt="houseliving" onClick={() => openModal(2)} />
          </div>
          <span className="cardspan1">{title}</span>
          <span className="cardspan2">E£{price}/Month</span>
      </div>

      {isModalOpen && (
        <div className="image-modal-overlay" onClick={closeModal}>
          <span className="close-modal" onClick={closeModal}>&times;</span>
          {images.length > 1 && <button className="slider-btn prev" onClick={prevImg}>&#10094;</button>}
          
          <img src={images[currentIdx]} alt="fullscreen" className="image-modal-content" onClick={(e) => e.stopPropagation()} />
          
          {images.length > 1 && <button className="slider-btn next" onClick={nextImg}>&#10095;</button>}
          
          <div className="slider-dots" onClick={(e) => e.stopPropagation()}>
            {images.map((_, idx) => (
              <span 
                key={idx} 
                className={`dot ${idx === currentIdx ? 'active' : ''}`} 
                onClick={(e) => { e.stopPropagation(); setCurrentIdx(idx); }}
              ></span>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default Card;