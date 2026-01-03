import React, { useEffect } from 'react'

import { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import arr_left from "../Assets/arr_left.png";
import arr_right from "../Assets/arr_right.png";
import CopyToClipboard from "react-copy-to-clipboard";


// import required modules
import { } from "swiper/modules";
import HowToStake from "../HowToStake/HowToStake";

const cardTextArray = [
  {
    heading: "Connect your cryptocurrency wallet",
    dis: `On our website, in the navigation bar and presale widget, you'll find a "connect wallet" button to link your crypto wallet`,
  },
  {
    heading: "Select the amount of tokens",
    dis: ` In the presale widget, choose the currency you wish to use, enter the desired amount of Wanderlust tokens, and click on "purchase tokens.`,
  },
  {
    heading: "Confirm the transaction",
    dis: "Confirm the transaction in your cryptocurrency wallet. Your funds will be transferred, and the tokens will be reserved in your wallet.",
  },
  {
    heading: "Claiming tokens",
    dis: `After the presale ends, you will be able to claim your tokens through our widget.`,
  },
  {
    heading: "Adding WLT token to your wallet",
    dis: `You can add the token to your wallet by importing a custom token using the address.`,
        dis2: `0xE77c62C........33b38e.`,
        showCopyButton: true, // Do not show the copy button here
  },
];


export default function HowToBuyMobile() {
    const buttonTexts = ["Connect", "Select", "Confirm", "Claim", "Add"];
    const buttonTextssec = ["Website", "Connect", "Choose", "Staking", "Redeem"];
    const levelTextssec = ["1", "2", "3", "4", "5"];
    const levelTexts = ["1", "2", "3", "4", "5"];
  const [copied, setCopied] = useState(false);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentIndex1, setCurrentIndex1] = useState(0);
  
    const [isFullOpacity, setIsFullOpacity] = useState(false);
  
    const swiperRef1 = useRef(null); // Initialize with null
    const swiperRef = useRef(null); // Initialize with null
  
    const handleNext = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % buttonTexts.length);
      setIsFullOpacity(true);
      if (swiperRef1.current && swiperRef1.current.slideNext) {
        swiperRef1.current.slideNext(); // Ensure slideNext is called
      }
    };
    const handleNextsec = () => {
      setCurrentIndex1((prevIndex) => (prevIndex + 1) % buttonTextssec.length);
      setIsFullOpacity(true);
      if (swiperRef.current && swiperRef.current.slideNext) {
        swiperRef.current.slideNext(); // Ensure slideNext is called
      }
    };
    useEffect(() => {
  
      setInterval(() => {
        setCopied(false);
      }, 3000);
    }, [ copied]);
  
    const handlePrev = () => {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? buttonTexts.length - 1 : prevIndex - 1
      );
      if (swiperRef1.current && swiperRef1.current.slidePrev) {
        swiperRef1.current.slidePrev(); // Ensure slidePrev is called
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
  
  
    const handleSlideMove = (index) => {
      setCurrentIndex(index); // Set the current index to the specific slide
      setIsFullOpacity(true); // Adjust opacity or other state if needed
      if (swiperRef1.current && swiperRef1.current.slideTo) {
        swiperRef1.current.slideTo(index); // Move to the specific slide
      }
    };
  
    const handleSlideMoveStake = (index) => {
      setCurrentIndex1(index); // Set the current index to the specific slide
      setIsFullOpacity(true); // Adjust opacity or other state if needed
      if (swiperRef.current && swiperRef.current.slideTo) {
        swiperRef.current.slideTo(index); // Move to the specific slide
      }
    };
  return (
    <section className="HowToBuy d-block d-md-none">
    <div className="container mt-5 mt-md-0">
      <div className="row justify-content-center">
        <div className="col-md-7 col-xxl-5">
          <div className="buy_b">
            <h1 className="atm_font hwo_r">How to buy?</h1>
          </div>

          <p className="atm_font buy_para text-white text-center">
            You can easily purchase Wanderlust tokens through our widget{" "}
            <br /> using your cryptocurrency wallet. The process is as
            follows:
          </p>
        </div>
      </div>

      <div className="row mt-5 justify-content-center ">
        <div className="col-md-10 col-xxl-8">
          <div className="buy_btns  d-md-grid position-relative">
            <div
              className="buyss_phas d-block d-md-none atm_font"
              style={{ background: "#F25252" }}
            >
              {buttonTexts[currentIndex]}
              <div className="level_btn" style={{ background: "#F25252" }}>
                {" "}
                {levelTexts[currentIndex]}
              </div>
            </div>

            {buttonTexts.map((text, index) => (
              <div
                key={index}
                className={`buyss_phas d-none d-md-block atm_font ${currentIndex === index ? "" : "buy_bles"
                  }`}
                style={{
                  cursor: "pointer",
                  // opacity: currentIndex === index ? 1 : 0.6,
                  background: currentIndex === index ? "#F25252" : "#000", // Active vs inactive
                }}
                onClick={() => handleSlideMove(index)}
              >
                {text}
                <div
                  className="level_btn "
                  style={{
                    background:
                      currentIndex === index ? "#F25252" : "#2CC0C0",

                  }}
                >
                  {levelTexts[index]}
                </div>
              </div>
            ))}

            <div className="control_btns rede" onClick={handlePrev}>
              <img src={arr_left} alt="" className="w-50" />
            </div>
            <div className=" cright rede" onClick={handleNext}>
              <img src={arr_right} alt="" className="w-50" />
            </div>
          </div>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef1.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setCurrentIndex(swiper.realIndex); // realIndex handles loop correctly
            }}
            slidesPerView={1}
            spaceBetween={10}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
            }}
            loop={true}
            modules={[]}
            className="mySwiper "
          >
            {cardTextArray.map((items, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`buy_box_here pc60`}
                  style={{
                    opacity: currentIndex === index ? 1 : 0.6,
                    width: "100%",
                    // height: "60vh",
                  }}
                >
                  <div className={`staking_content_here_inner `}  >


                    <div className="bb_b head_shadow atm_font">{items?.heading}</div>
                    <div className="buy_content_here">
                      <p className="atm_font ">{items?.dis}
                      <p className="atm_font ">{items?.dis2}</p></p>
                      {items.showCopyButton && (
            <CopyToClipboard 
              text={"0xE77c62CaCcC76a72017DA2576CAAB1b50533b38e"}
              onCopy={() => setCopied(true)}
            >
              <button
                className="copy_btn copied"
               
              >
                {copied ? <>COPIED</> : "COPY"}
              </button>
            </CopyToClipboard>
          )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* // STAKING PAGE  */}

      <HowToStake />



    </div>
  </section>
  )
}
