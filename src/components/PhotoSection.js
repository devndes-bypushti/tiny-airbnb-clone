// import "./PhotoSection.css";

// export default function PhotoSection({
//   id,
//   title,
//   amenities,
//   images,
//   imageStartIndex = 0,
//   onImageClick,
// }) {
//   // The Photo Tour section visually shows only the
//   // first 3 images:
//   // 1 large image + 2 smaller images.
//   //
//   // The COMPLETE "images" array is still retained
//   // by PhotoTour for Lightbox navigation.

//   const visibleImages = images.slice(0, 3);

//   return (
//     <section
//       id={id}
//       className="photoSection"
//     >

//       {/* =========================
//           LEFT INFORMATION
//       ========================= */}

//       <div className="photoInfo">

//         <h2>
//           {title}
//         </h2>

//         <p className="photoAmenities">
//           {amenities.join(" · ")}
//         </p>

//       </div>


//       {/* =========================
//           RIGHT IMAGE GALLERY
//       ========================= */}

//       <div className="photoGallery">

//         {visibleImages.map((image, index) => (

//           <button
//             key={`${id}-${index}`}
//             type="button"
//             className={
//               index === 0
//                 ? "photoGalleryItem photoGalleryHero"
//                 : "photoGalleryItem photoGalleryThumb"
//             }
//             onClick={() =>
//               onImageClick(imageStartIndex + index)
//             }
//             aria-label={`Open ${title} photo ${
//               index + 1
//             }`}
//           >

//             <img
//               src={image}
//               alt={`${title} photo ${index + 1}`}
//             />

//           </button>

//         ))}

//       </div>

//     </section>
//   );
// }




import "./PhotoSection.css";

export default function PhotoSection({
  id,
  title,
  amenities,
  images,
  imageStartIndex = 0,
  onImageClick,
}) {
  const visibleImages = images.slice(0, 3);

  return (
    <section
      id={id}
      className="photoSection"
    >

      {/* LEFT INFORMATION */}
      <div className="photoInfo">

        <h2>
          {title}
        </h2>

        <p className="photoAmenities">
          {amenities.join(" · ")}
        </p>

      </div>


      {/* RIGHT IMAGE GALLERY */}
      <div className="photoGallery">

        {visibleImages.map((image, index) => (

          <button
            key={`${id}-${index}`}
            type="button"
            className={
              index === 0
                ? "photoGalleryItem photoGalleryHero"
                : "photoGalleryItem photoGalleryThumb"
            }
            onClick={() =>
              onImageClick(imageStartIndex + index)
            }
            aria-label={`Open ${title} photo ${index + 1}`}
          >

            <img
              src={image}
              alt={`${title} photo ${index + 1}`}
            />

          </button>

        ))}

      </div>

    </section>
  );
}