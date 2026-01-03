import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import arr_left from "../Assets/arr_left.png";
import arr_right from "../Assets/arr_right.png";

// import "./HowToStake.css";

const StakBoxText = [
  {
    heading: "Go to the staking page",
    dis: `After purchasing tokens, use the navigation panel on our website to go to the staking page.`,
  },
  {
    heading: "Connect your cryptocurrency wallet",
    dis: `Ensure that your crypto wallet is connected.`,
  },
  {
    heading: "Select the amount of tokens to stake",
    dis: `In the bar, you can enter the amount of tokens you want to stake.`,
  },
  {
    heading: "Stake your tokens",
    dis: `Click on the "Stake" button and confirm the transaction in your cryptocurrency wallet. Your tokens will now be staked and will start earning rewards.`,
  },
  {
    heading: "Redeem your tokens",
    dis: `You can redeem tokens at any time. If you redeem them during the presale, they will be transferred to the reserved balance.`,
  },
];

export default function HowToStake() {
  const buttonTextssec = ["Website", "Connect", "Choose", "Staking", "Redeem"];
  const levelTextssec = ["1", "2", "3", "4", "5"];

  const [currentIndex1, setCurrentIndex1] = useState(0);
  const swiperRef = useRef(null);

  // Handle next button functionality
  const handleNextsec = () => {
    if (swiperRef.current && swiperRef.current.slideNext) {
      swiperRef.current.slideNext();
    }
  };

  // Handle previous button functionality
  const handlePrevsec = () => {
    if (swiperRef.current && swiperRef.current.slidePrev) {
      swiperRef.current.slidePrev();
    }
  };

  // Handle slide move when a specific step button is clicked
  const handleSlideMoveStake = (index) => {
    setCurrentIndex1(index);
    if (swiperRef.current && swiperRef.current.slideToLoop) {
      swiperRef.current.slideToLoop(index); // Ensure correct slide is displayed in loop mode
    }
  };

  return (
    <div className="stkaing_margin">
      {/* Title and description */}
      <div className="row justify-content-center stkaal">
        <div className="col-md-6 col-xxl-5">
          <div className="buy_b">
            <h1 className="atm_font hwo_r">How to stake?</h1>
          </div>
          <p className="atm_font buy_para text-white text-center">
            After purchasing Wanderlust tokens, you can start staking them to
            earn rewards. Here's how to do it:
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="row mt-5 justify-content-center">
        <div className="col-md-11 col-xxl-8">
          <div className="buy_btns  position-relative">
            <div className=" d-block d-lg-none atm_font" style={{ background: "#FBAB33" }}>
              {buttonTextssec[currentIndex1]}
              <div className="level_btn" style={{ background: "#FBAB33" }}>
                {levelTextssec[currentIndex1]}
              </div>
            </div>

            {buttonTextssec.map((text, index) => (
              <div
                key={index}
                className={`buyss_phas_stake d-none d-md-block atm_font ${currentIndex1 === index ? "" : "yesal"}`}
                style={{
                  cursor: "pointer",
                  background: currentIndex1 === index ? "#FBAB33" : "#2CC0C0",
                  opacity: currentIndex1 === index ? 1 : 0.6,
                }}
                onClick={() => handleSlideMoveStake(index)}
              >
                {text}
                <div
                  className="level_btn"
                  style={{
                    background: currentIndex1 === index ? "#FBAB33" : "#2CC0C0",
                  }}
                >
                  {levelTextssec[index]}
                </div>
              </div>
            ))}

            {/* Previous Button */}
            <div
              className="control_btns yesal"
              onClick={handlePrevsec}
              style={{ cursor: "pointer" }}
            >
              <img src={arr_left} alt="Previous" className="w-50" />
            </div>

            {/* Next Button */}
            <div
              className="cright yesal"
              onClick={handleNextsec}
              style={{ cursor: "pointer" }}
            >
              <img src={arr_right} alt="Next" className="w-50" />
            </div>
          </div>

          {/* Swiper Slides */}
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setCurrentIndex1(swiper.realIndex); // Update index on slide change
            }}
            slidesPerView={3}
            spaceBetween={30}
            loop={true} // Enable looping
            className="mySwiper mt-1"
          >
            {StakBoxText.map((items, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`buy_box_here buy_stake pc60`}
                  style={{
                    opacity: currentIndex1 === index ? 1 : 0.6,
                    width: "100%",
                    background: "#FBAB33",
                  }}
                >
                  <div className={`staking_content_here_inner`}>
                    <div className="bb_b head_shadow atm_font">{items.heading}</div>
                    <div className="buy_content_here">
                      <p className="atm_font">{items.dis}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
