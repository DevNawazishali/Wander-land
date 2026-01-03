import React from 'react'
import { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import arr_left from "../Assets/arr_left.png";
import arr_right from "../Assets/arr_right.png";

// import required modules
import {} from "swiper/modules";
// import HowToStake from "../HowToStake/HowToStake";

import "./HowToStake.css"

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
    dis: ` Click on the "Stake" button and confirm the transaction in your cryptocurrency wallet. Your tokens will now be staked and will start earning rewards.`,
  },
  {
    heading: "Redeem your tokens",
    dis: `You can redeem tokens at any time. If you redeem them during the presale, they will be transferred to the reserved balance`,
  },
];

export default function HowToStake() {
    const buttonTexts = ["Connect", "Select", "Confirm", "Claim", "Add"];
    const buttonTextssec = ["Website", "Connect", "Choose", "Staking", "Redeem"];
    const levelTextssec = ["1", "2", "3", "4", "5"];
    const levelTexts = ["1", "2", "3", "4", "5"];

    const [currentIndex1, setCurrentIndex1] = useState(0);
    const [clickedButtons, setClickedButtons] = useState([]); // Track clicked buttons






    const swiperRef1 = useRef(null); // Initialize with null
    const swiperRef = useRef(null); // Initialize with null


    const handleNextsec = () => {
      setCurrentIndex1((prevIndex) => (prevIndex + 1) % buttonTextssec.length);
    //   setIsFullOpacity(true);
      if (swiperRef.current && swiperRef.current.slideNext) {
        swiperRef.current.slideNext(); // Ensure slideNext is called
      }
    };


    const handlePrevsec = () => {
      setCurrentIndex1((prevIndex) =>
        prevIndex === 0 ? buttonTextssec.length - 1 : prevIndex - 1
      );
      if (swiperRef.current && swiperRef.current.slidePrev) {
        swiperRef.current.slidePrev(); // Ensure slidePrev is called
      }
    };




    const handleSlideMoveStake = (index) => {
      setCurrentIndex1(index); // Set the current index to the specific slide
    //   setIsFullOpacity(true); // Adjust opacity or other state if needed

      if (swiperRef.current && swiperRef.current.slideTo) {
        swiperRef.current.slideTo(index); // Move to the specific slide
      }
    };
  return (
    <div>

<div className="row justify-content-center stkaal  ">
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

        <div className="row mt-5 justify-content-center">
          <div className="col-md-10 col-xxl-8">
            <div className="buy_btns  d-md-grid position-relative">
              {/* <div className='buyss_phas d-none d-md-block atm_font' style={{ background: "#FBAB33" }}>
                                Website
                                <div className="level_btn" style={{ background: "#FBAB33" }}>1</div>
                            </div> */}
              <div
                className="buyss_phas_stake d-block d-md-none atm_font"
                style={{ background: "#FBAB33" }}
              >
                {buttonTextssec[currentIndex1]}
                <div className="level_btn" style={{ background: "#FBAB33" }}>
                  {" "}
                  {levelTextssec[currentIndex1]}
                </div>
              </div>

              {buttonTextssec.map((text, index) => (
                <div
                  key={index}
                  className={`buyss_phas_stake d-none d-md-block atm_font ${
                    currentIndex1 === index ? "" : "yesal"
                  }`}
                  style={{
                    cursor:"pointer",
                    opacity: currentIndex1 === index ? 1 : 0.6,
                    background: currentIndex1 === index ? "#FBAB33" : "#2CC0C0", // Active vs inactive
                  }}
                  onClick={()=>handleSlideMoveStake(index)}
                >
                  {text}
                  <div
                    className="level_btn"
                    style={{
                      background:
                        currentIndex1 === index ? "#FBAB33" : "#2CC0C0", // Keep same background color
                    }}
                  >
                    {levelTexts[index]}
                  </div>
                </div>
              ))}

              <div className="control_btns yesal" onClick={handlePrevsec}>
                <img src={arr_left} alt="" className="w-50" />
              </div>
              <div className=" cright yesal" onClick={handleNextsec}>
                <img src={arr_right} alt="" className="w-50" />
              </div>
            </div>

            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setCurrentIndex1(swiper.realIndex); // realIndex handles loop correctly
              }}
              slidesPerView={1}
              spaceBetween={10}
              pagination={{
                clickable: true,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
              }}
              loop={true}
              modules={[]}
              className="mySwiper mt-1"
            >

              {StakBoxText?.map((items, index) => (
                <SwiperSlide key={index}>
                  <div
                    className={`buy_box_here pc60`}
                    style={{
                      opacity: currentIndex1 === index ? 1 : 0.6,
                      width: "100%",
                      background:"#FBAB33"

                    }}
                  >
                  <div className={`staking_content_here_inner `}
                //   style={{opacity: currentIndex1 === index ? 1 : 0.0,}}
                  >


                    <div className="bb_b head_shadow atm_font">{items?.heading}</div>
                    <div className="buy_content_here">
                      <p className="atm_font ">{items?.dis}</p>
                    </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
    </div>
  )
}
