// import "./PhotoTour.css";

// import Header from "./components/Header";
// import PhotoTabs from "./components/PhotoTabs";
// import PhotoSection from "./components/PhotoSection";

// import LR1 from "./assets/images/LR_1.png";
// import LR2 from "./assets/images/LR_2.png";
// import LR3 from "./assets/images/LR_3.png";

// export default function PhotoTour() {
//   return (
//     <div className="tourPage">

//       {/* Sticky Header */}
//       <Header />

//       {/* Everything below the header */}
//       <main className="tourContainer">

//         <PhotoTabs />

//         <PhotoSection
//           id="living-room-1"
//           title="Living room 1"
//           amenities={[
//             "Sofa",
//             "Air conditioning",
//             "Ceiling fan",
//             "TV",
//           ]}
//           images={[LR1, LR2, LR3]}
//         />

//       </main>

//     </div>
//   );
// }

import "./PhotoTour.css";

import { useState } from "react";

import PhotoTourHeader from "./components/PhotoTourHeader";
import PhotoTabs from "./components/PhotoTabs";
import PhotoSection from "./components/PhotoSection";
import Lightbox from "./components/Lightbox";

import LR1 from "./assets/images/LR_1.png";
import LR2 from "./assets/images/LR_2.png";
import LR3 from "./assets/images/LR_3.png";


export default function PhotoTour() {

  /*
   * All currently available photos.
   *
   * For now we only have 3 photos
   * for Living room 1.
   */

  const allPhotos = [
    {
      src: LR1,
      title: "Living room 1",
    },
    {
      src: LR2,
      title: "Living room 1",
    },
    {
      src: LR3,
      title: "Living room 1",
    },
  ];


  /*
   * null = lightbox is closed
   *
   * 0 = first photo
   * 1 = second photo
   * 2 = third photo
   */

  const [lightboxIndex, setLightboxIndex] = useState(null);


  return (
    <div className="tourPage">

      {/* =========================
          HEADER
      ========================= */}

      <PhotoTourHeader />


      {/* =========================
          PHOTO TOUR CONTENT
      ========================= */}

      <main className="tourContainer">

        {/* TOP PHOTO TABS */}

        <PhotoTabs />


        {/* LIVING ROOM 1 */}

        <PhotoSection
          id="living-room-1"

          title="Living room 1"

          amenities={[
            "Sofa",
            "Air conditioning",
            "Ceiling fan",
            "TV",
          ]}

          images={[
            LR1,
            LR2,
            LR3,
          ]}

          imageStartIndex={0}

          onImageClick={setLightboxIndex}
        />

      </main>


      {/* =========================
          LIGHTBOX
      ========================= */}

      {lightboxIndex !== null && (

        <Lightbox
          photos={allPhotos}

          currentIndex={lightboxIndex}

          onClose={() =>
            setLightboxIndex(null)
          }

          onNavigate={
            setLightboxIndex
          }
        />

      )}

    </div>
  );
}