import "./PhotoTourHeader.css";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PhotoTourHeader() {
  const navigate = useNavigate();

  const [shareBounce, setShareBounce] = useState(false);
  const [heartBounce, setHeartBounce] = useState(false);

  const handleShareClick = () => {
    setShareBounce(true);

    setTimeout(() => {
      setShareBounce(false);
    }, 250);
  };

  const handleHeartClick = () => {
    setHeartBounce(true);

    setTimeout(() => {
      setHeartBounce(false);
    }, 250);
  };

  return (
    <header className="photoTourHeader">

      <div className="photoTourHeaderInner">

        {/* =========================
            LEFT: BACK BUTTON
        ========================= */}

        <button
          type="button"
          className="photoTourBackButton"
          onClick={() => navigate("/")}
          aria-label="Back to listing page"
        >
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            role="presentation"
            focusable="false"
          >
            <path
              d="M20.5 4.5L9 16l11.5 11.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>


        {/* =========================
            CENTER: TITLE
        ========================= */}

        <h1 className="photoTourHeaderTitle">
          Photo tour
        </h1>


        {/* =========================
            RIGHT: SHARE + HEART
        ========================= */}

        <div className="photoTourHeaderActions">

          {/* Share */}
          <button
            type="button"
            className={`photoTourIconButton ${
              shareBounce ? "iconBounce" : ""
            }`}
            onClick={handleShareClick}
            aria-label="Share"
          >
            <svg
              viewBox="0 0 32 32"
              aria-hidden="true"
              role="presentation"
              focusable="false"
            >
              <path
                d="
                  M27 18v9
                  c0 1.1046-.8954 2-2 2H7
                  c-1.10457 0-2-.8954-2-2v-9
                  M16 3v21
                  M6 14l9.2929-9.29289
                  c.3905-.39053 1.0237-.39053 1.4142 0L26 14
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>


          {/* Heart */}
          <button
            type="button"
            className={`photoTourIconButton ${
              heartBounce ? "iconBounce" : ""
            }`}
            onClick={handleHeartClick}
            aria-label="Save"
          >
            <svg
              viewBox="0 0 32 32"
              aria-hidden="true"
              role="presentation"
              focusable="false"
            >
              <path
                d="
                  m15.9998 28.6668
                  c7.1667-4.8847 14.3334-10.8844 14.3334-18.1088
                  0-1.84951-.6993-3.69794-2.0988-5.10877
                  -1.3996-1.4098-3.2332-2.11573-5.0679-2.11573
                  -1.8336 0-3.6683.70593-5.0668 2.11573
                  l-2.0999 2.11677
                  -2.0988-2.11677
                  c-1.3995-1.4098-3.2332-2.11573-5.06783-2.11573
                  -1.83364 0-3.66831.70593-5.06683 2.11573
                  -1.39955 1.41083-2.09984 3.25926-2.09984 5.10877
                  0 7.2244 7.16667 13.2241 14.3333 18.1088z
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </button>

        </div>

      </div>

    </header>
  );
}