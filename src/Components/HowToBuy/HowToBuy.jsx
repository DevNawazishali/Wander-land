import React, { useEffect } from "react";
import "./HowToBuy.css";
import { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import CopyToClipboard from "react-copy-to-clipboard";

import "swiper/css";
import arr_left from "../Assets/arr_left.png";
import arr_right from "../Assets/arr_right.png";
import HowToStake from "../HowToStake/HowToStake";
import HowToStakeDesktop from "../HowToStakeDesktop/HowToStakeDesktop";

const cardTextArray = [
  {
    heading: "Connect your cryptocurrency wallet",
    dis: `On our website, in the navigation bar and presale widget, you'll find a "connect wallet" button to link your crypto wallet.`,
    showCopyButton: false, // Do not show the copy button here
  },
  {
    heading: "Select the amount of tokens",
    dis: `In the presale widget, choose the currency you wish to use, enter the desired amount of Wanderlust tokens, and click on "purchase tokens."`,
    showCopyButton: false, // Do not show the copy button here
  },
  {
    heading: "Confirm the transaction",
    dis: "Confirm the transaction in your cryptocurrency wallet. Your funds will be transferred, and the tokens will be reserved in your wallet.",
    showCopyButton: false, // Do not show the copy button here
  },
  {
    heading: "Claiming tokens",
    dis: `After the presale ends, you will be able to claim your tokens through our widget.`,
    showCopyButton: false, // Do not show the copy button here
  },
  {
    heading: "Adding WLT token to your wallet",
    dis: `You can add the token to your wallet by importing a custom token using the address `,
    dis2: `0xE77c62C........33b38e.`,
    showCopyButton: true, // Do not show the copy button here
  },
  
];

const buttonTexts = ["Connect", "Select", "Confirm", "Claim", "Add"];
const levelTexts = ["1", "2", "3", "4", "5"];

export default function HowToBuy() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const swiperRef = useRef(null);
  const [copied, setCopied] = useState(false);


  const handleNext = () => {
    if (swiperRef.current && swiperRef.current.slideNext) {
      swiperRef.current.slideNext();
    }
  };

  const handlePrev = () => {
    if (swiperRef.current && swiperRef.current.slidePrev) {
      swiperRef.current.slidePrev();
    }
  };

  const handleSlideMove = (index) => {
    setCurrentIndex(index); // Update the current index

    // Ensure the swiper scrolls to the correct slide
    if (swiperRef.current && swiperRef.current.slideToLoop) {
      swiperRef.current.slideToLoop(index); // Adjust to scroll to the proper slide even with looping
    }
  };

  useEffect(() => {
  
    setInterval(() => {
      setCopied(false);
    }, 3000);
  }, [ copied]);

  return (
    <section className="HowToBuy d-none d-md-block ">
      <div className="container mt-5 mt-md-0">
        <div className="row justify-content-center">
          <div className="col-md-7 col-xxl-6">
            <div className="buy_b">
              <h1 className="atm_font hwo_r">How to buy?</h1>
            </div>

            <p className="atm_font buy_para text-white text-center">
              You can easily purchase Wanderlust tokens through our widget{" "}
              using your cryptocurrency wallet. The process is as
              follows:
            </p>
          </div>
        </div>

        <div className="row mt-5 justify-content-center ">
          <div className="col-md-12 col-lg-10 col-xxl-8">
            <div className="buy_btns d-md-grid position-relative">
              {buttonTexts.map((text, index) => (
                <div
                  key={index}
                  className={`buyss_phas d-none d-md-block atm_font ${
                    currentIndex === index ? "" : "buy_bles"
                  }`}
                  style={{
                    cursor: "pointer",
                    background: currentIndex === index ? "#F25252" : "#000",
                  }}
                  onClick={() => handleSlideMove(index)}
                >
                  {text}
                  <div
                    className="level_btn"
                    style={{
                      background: currentIndex === index ? "#F25252" : "#2CC0C0",
                    }}
                  >
                    {levelTexts[index]}
                  </div>
                </div>
              ))}

              {/* Making the buttons always clickable */}
              <div className="control_btns rede" onClick={handlePrev} style={{ cursor: "pointer" }}>
                <img src={arr_left} alt="" className="w-50" />
              </div>

              <div className="cright rede" onClick={handleNext} style={{ cursor: "pointer" }}>
                <img src={arr_right} alt="" className="w-50" />
              </div>
            </div>

            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setCurrentIndex(swiper.realIndex); // Update currentIndex on slide change
              }}
              slidesPerView={3} // Show 3 slides at once
              spaceBetween={30}
              
              loop={true}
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
               // Enabling looping
              className="mySwiper"

            >
              {cardTextArray.map((items, index) => (
                <SwiperSlide key={index}>
                  <div
                    className={`buy_box_here pc60`}
                    style={{
                      opacity: currentIndex === index ? 1 : 0.6,
                      width: "100%",
                    }}
                  >
                    <div className={`staking_content_here_inner`}>
                      <div className="bb_b head_shadow atm_font">
                        {items?.heading}
                      </div>
                      <div className="buy_content_here">
                        <p className="atm_font  ">{items?.dis}
                        <p className="waladd text-truncate">{items?.dis2}</p>
                    </p>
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

        <HowToStakeDesktop />
        {/* <HowToStake /> */}
      </div>
    </section>
  );
}
