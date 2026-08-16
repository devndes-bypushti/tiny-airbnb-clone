import "./PhotoTabs.css";

import LR1 from "../assets/images/LR_1.png";
import LR2 from "../assets/images/LR2_1.png";
import FK from "../assets/images/FK_1.png";
import BDRM from "../assets/images/bdrm1.png";
import FB from "../assets/images/FB1.png";
import GYM from "../assets/images/gym1.png";
import EXT from "../assets/images/ext1.png";
import POOL from "../assets/images/pool1.png";
import AD from "../assets/images/ad1.png";

const tabs = [
  {
    id: "living-room-1",
    title: "Living room 1",
    image: LR1,
  },
  {
    id: "living-room-2",
    title: "Living room 2",
    image: LR2,
  },
  {
    id: "full-kitchen",
    title: "Full kitchen",
    image: FK,
  },
  {
    id: "bedroom",
    title: "Bedroom",
    image: BDRM,
  },
  {
    id: "bathroom",
    title: "Bathroom",
    image: FB,
  },
  {
    id: "gym",
    title: "Gym",
    image: GYM,
  },
  {
    id: "exterior",
    title: "Exterior",
    image: EXT,
  },
  {
    id: "pool",
    title: "Pool",
    image: POOL,
  },
  {
    id: "additional",
    title: "Additional photos",
    image: AD,
  },
];

export default function PhotoTabs() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="photoTabs">

      {tabs.map((tab) => (

        <button
          key={tab.id}
          className="photoTab"
          onClick={() => scrollToSection(tab.id)}
        >

          <div className="photoTabImage">

            <img src={tab.image} alt={tab.title} />

          </div>

          <span>{tab.title}</span>

        </button>

      ))}

    </section>
  );
}