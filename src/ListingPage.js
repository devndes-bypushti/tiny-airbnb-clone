import "./ListingPage.css";

import { useNavigate } from "react-router-dom";

import Header from "./components/Header";

import hero from "./assets/images/hero.png";
import img2 from "./assets/images/img_2.png";
import img3 from "./assets/images/img_3.png";
import img4 from "./assets/images/img_4.png";
import img5 from "./assets/images/img_5.png";

import { FiShare, FiHeart } from "react-icons/fi";
import { BsGrid3X3Gap } from "react-icons/bs";

import { useState } from "react";

function ListingPage() {

  const [saved, setSaved] = useState(false);

  const navigate = useNavigate();

  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  return (
    <div className="page">

      {/* =========================
          FIRST PAGE HEADER
      ========================= */}

      <Header />


      {/* =========================
          LISTING PAGE CONTENT
      ========================= */}

      <div className="container">

        <div className="titleRow">

          <h1>
            Romantic Jacuzzi 1BHK Candolim | Mirashya UG10
          </h1>

          <div className="actions">

            <button
              onClick={() => {
                showToast("Share options");
              }}
            >
              <FiShare />
              <span>Share</span>
            </button>


            <button
              onClick={() => {
                setSaved(!saved);

                showToast(
                  !saved
                    ? "Saved to wishlist"
                    : "Removed from wishlist"
                );
              }}
            >

              <FiHeart
                color={saved ? "#FF385C" : "#222"}
                fill={saved ? "#FF385C" : "none"}
              />

              <span>
                Save
              </span>

            </button>

          </div>

        </div>


        {/* =========================
            MAIN GALLERY
        ========================= */}

        <div className="gallery">

          <button>
            <img
              src={hero}
              alt=""
            />
          </button>


          <button>
            <img
              src={img2}
              alt=""
            />
          </button>


          <button>
            <img
              src={img3}
              alt=""
            />
          </button>


          <button>
            <img
              src={img4}
              alt=""
            />
          </button>


          <button>
            <img
              src={img5}
              alt=""
            />
          </button>


          {/* =========================
              SHOW ALL PHOTOS
          ========================= */}

          <button
            className="showPhotos"
            onClick={() => navigate("/photo-tour")}
          >
            <BsGrid3X3Gap />
            Show all photos
          </button>

        </div>


        {/* =========================
            PROPERTY HEADER
        ========================= */}

        <div className="propertyHeader">

          <h2>
            Entire serviced apartment in Candolim, India
          </h2>

          <p>
            3 guests · 1 bedroom · 1 bed · 1 bathroom
          </p>

        </div>


        {/* =========================
            TOAST
        ========================= */}

        {toast && (
          <div className="toast">
            {toast}
          </div>
        )}

      </div>

    </div>
  );
}

export default ListingPage;