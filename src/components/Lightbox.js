import "./Lightbox.css";

import { useEffect, useRef } from "react";
import {
  BsGrid3X3Gap,
} from "react-icons/bs";
import {
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

export default function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) {
  const gridButtonRef = useRef(null);
  const previousButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Remember whatever element opened the lightbox.
  // This lets us return focus to it when the lightbox closes.
  const returnFocusRef = useRef(document.activeElement);

  const currentPhoto = photos[currentIndex];

  const isFirstPhoto = currentIndex === 0;
  const isLastPhoto = currentIndex === photos.length - 1;

  const goToPrevious = () => {
    if (!isFirstPhoto) {
      onNavigate(currentIndex - 1);
    }
  };

  const goToNext = () => {
    if (!isLastPhoto) {
      onNavigate(currentIndex + 1);
    }
  };

  useEffect(() => {
    // Automatically focus the close button when lightbox opens.
    closeButtonRef.current?.focus();

    // Prevent the Photo Tour page behind the lightbox from scrolling.
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      // Close lightbox
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Previous image
      if (event.key === "ArrowLeft") {
        event.preventDefault();

        if (!isFirstPhoto) {
          onNavigate(currentIndex - 1);
        }

        return;
      }

      // Next image
      if (event.key === "ArrowRight") {
        event.preventDefault();

        if (!isLastPhoto) {
          onNavigate(currentIndex + 1);
        }

        return;
      }

      // Keep keyboard focus inside the lightbox.
      if (event.key === "Tab") {
        const focusableElements = [
          gridButtonRef.current,
          previousButtonRef.current,
          nextButtonRef.current,
          closeButtonRef.current,
        ].filter(Boolean);

        if (focusableElements.length === 0) {
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement =
          focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }

        if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      // Restore page scrolling.
      document.body.style.overflow = originalOverflow;

      // Return focus to the image that originally opened the lightbox.
      if (
        returnFocusRef.current &&
        typeof returnFocusRef.current.focus === "function"
      ) {
        returnFocusRef.current.focus();
      }
    };
  }, [
    currentIndex,
    isFirstPhoto,
    isLastPhoto,
    onClose,
    onNavigate,
  ]);

  if (!currentPhoto) {
    return null;
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${currentPhoto.title} photo viewer`}
    >

      {/* Header */}
      <header className="lightboxHeader">

        {/* Left: Return to Photo Tour */}
        <button
          ref={gridButtonRef}
          type="button"
          className="lightboxHeaderButton"
          onClick={onClose}
          aria-label="Back to photo tour"
        >
          <BsGrid3X3Gap />
        </button>

        {/* Center: Photo title */}
        <h1 className="lightboxTitle">
          {currentPhoto.title}
        </h1>

        {/* Right: Counter + Close */}
        <div className="lightboxHeaderRight">

          <span
            className="lightboxCounter"
            aria-live="polite"
          >
            {currentIndex + 1} of {photos.length}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            className="lightboxHeaderButton closeButton"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <FiX />
          </button>

        </div>

      </header>


      {/* Main image area */}
      <main className="lightboxStage">

        {/* Previous */}
        <button
          ref={previousButtonRef}
          type="button"
          className={`lightboxArrow lightboxArrowLeft ${
            isFirstPhoto ? "disabled" : ""
          }`}
          onClick={goToPrevious}
          disabled={isFirstPhoto}
          aria-label="Previous photo"
        >
          <FiChevronLeft />
        </button>


        {/* Current Image */}
        <img
          className="lightboxImage"
          src={currentPhoto.src}
          alt={`${currentPhoto.title}, photo ${
            currentIndex + 1
          } of ${photos.length}`}
        />


        {/* Next */}
        <button
          ref={nextButtonRef}
          type="button"
          className={`lightboxArrow lightboxArrowRight ${
            isLastPhoto ? "disabled" : ""
          }`}
          onClick={goToNext}
          disabled={isLastPhoto}
          aria-label="Next photo"
        >
          <FiChevronRight />
        </button>

      </main>

    </div>
  );
}