import React from "react";
import "./AboutUs.css";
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

export default function AboutUs() {
  const swiperRef = useRef();

  const checking =()=>{
    alert("clicked")
  }
  return (
    <div className="AboutUs" id="about">
      <div className="container about_content">
        <div className="row d-none d-md-flex ">
          <div className="col-md-1 col-xxl-1"></div>
          <div className="col-md-7  col-xxl-6">
            <div className="about_box">
            <div className="inner_shadow">
            <div className="about_header">
                <h2 className="atm_font">About us</h2>
              </div>
              <p className="about_para text-white fw-semibold atm_font ">
                In 2024, Wanderlust was born, a cryptocurrency that combines a
                passion for travel with blockchain technology. A young
                adventurer named Alex decided to create a digital currency to
                help travelers explore the world. Together with a team of
                developers, they created Wanderlust, a decentralized
                cryptocurrency.
              </p>
            </div>
              
            </div>
          </div>
        </div>
        <div className="row  d-none d-md-flex justify-content-center my-5">
          <div className="col-md-7 col-xxl-6">
            <div className="about_box">
            <div className="inner_shadow">

          
              <p className="about_para text-white fw-semibold atm_font ">
                Wanderlust quickly spread among travelers, where technology and
                a passion for discovery go hand in hand. Thanks to Wanderlust,
                travel became more enjoyable, opening the world to those who
                seek shared adventures.
                <p className="about_para text-white fw-semibold atm_font ">
                  The new travel platform, utilizing web3 technology, allows
                  users to create profiles based on their crypto wallets and
                  interact with other travelers. Users can write reviews of
                  visited businesses and places, share photos, videos, rate
                  others' experiences, and find parties to travel the world
                  with. The platform will also feature a marketplace where users
                  can purchase various travel-related advisory services.
                </p>
              </p>
              </div>
            </div>
          </div>
        </div>
        <div className="row d-none d-md-flex ">
          <div className="col-md-1"></div>
          <div className="col-md-7 col-xxl-6 ">
            <div className="about_box">
            <div className="inner_shadow">

           
              <p className="about_para text-white fw-semibold atm_font ">
                The platform includes a reward and challenge system that
                motivates travelers to actively participate. The entire system
                is gamified through NFTs and community rewards. Users build the
                level of their user profile and earn unique NFTs for their
                journeys.
              </p>
              <p className="about_para text-white fw-semibold atm_font ">
                Wanderlust and its travel platform represent a new way to
                explore the world, connect travelers, and use modern technology
                to create unforgettable experiences.
              </p>
              </div>
            </div>
          </div>
        </div>

        {/* about us mobile  */}

        <div className="container position-relative d-block d-md-none">

        <div className="about_us_control_btn "  onClick={() => swiperRef.current.slidePrev()}   >
                <img src={arr_left} alt="" className="w-50" />
              </div>
              <div className=" about_us_control_btn_left "  onClick={() => swiperRef.current.slideNext()}>
                <img src={arr_right} alt="" className="w-50" />
              </div>
          <Swiper
           onSwiper={(swiper) => {
                  swiperRef.current = swiper;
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
                slidesPerView: 4,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 50,
              },
            }}
            loop={true}
            modules={[]}

            className="mySwiper mt-5 "
          >
            <SwiperSlide> 
              <div className="about_box">
                <div className="about_header">
                  <h2 className="atm_font mb-0 py-2">About us</h2>
                </div>
                <p className="about_para text-white fw-semibold atm_font ">
                  2024 saw the birth of Wanderlust, a cryptocurrency that
                  combines a passion for travel with blockchain technology.
                  Alex, a young adventurer, decided to create a digital currency
                  that would help travelers explore the world. Together with a
                  team of developers, they created Wanderlust, a decentralized
                  cryptocurrency.
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="about_box">
                <p className="about_para text-white fw-semibold atm_font ">
                  Wanderlust has quickly spread among travelers where technology
                  and a passion for discovery go hand in hand. Wanderlust has
                  made travel more fun, opening up the world to all who crave
                  adventure. The new travel platform using web3 technology
                  allows users to create profiles based on their crypto wallets
                  and interact with other travelers. Users can write reviews of
                  visited businesses and places, share photos, videos and rate
                  the experiences of others.
                </p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="col-md-7 ">
                <div className="about_box">
                  <p className="about_para text-white fw-semibold atm_font ">
                    The platform includes a reward and challenge system that
                    motivates travelers to actively engage. The whole system is
                    based on NFTs that users can sell. In addition, users build
                    up their user profile level and earn unique NFTs for their
                    journeys. These NFTs can be rewarded for completing
                    challenges and participating in events.
                  </p>
                  <p className="about_para text-white fw-semibold atm_font ">
                    Wanderlust and its travel platform represent a new way to
                    discover the world, connect travelers and use modern
                    technology to create unforgettable experiences.
                  </p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>


        {/* <div className="about_us_mobile_mode">
        <div className="about_box">
            <div className="inner_shadow">
            <div className="about_header">
                <h2 className="atm_font">About us</h2>
              </div>
              <p className="about_para text-white fw-semibold atm_font ">
                In 2024, Wanderlust was born, a cryptocurrency that combines a
                passion for travel with blockchain technology. A young
                adventurer named Alex decided to create a digital currency to
                help travelers explore the world. Together with a team of
                developers, they created Wanderlust, a decentralized
                cryptocurrency.
              </p>
            </div>
              
            </div>
            <div className="about_box">
            <div className="inner_shadow">

          
              <p className="about_para text-white fw-semibold atm_font ">
                Wanderlust quickly spread among travelers, where technology and
                a passion for discovery go hand in hand. Thanks to Wanderlust,
                travel became more enjoyable, opening the world to those who
                seek shared adventures.
                <p className="about_para text-white fw-semibold atm_font ">
                  The new travel platform, utilizing web3 technology, allows
                  users to create profiles based on their crypto wallets and
                  interact with other travelers. Users can write reviews of
                  visited businesses and places, share photos, videos, rate
                  others' experiences, and find parties to travel the world
                  with. The platform will also feature a marketplace where users
                  can purchase various travel-related advisory services.
                </p>
              </p>
              </div>
            </div>
            <div className="about_box">
            <div className="inner_shadow">

           
              <p className="about_para text-white fw-semibold atm_font ">
                The platform includes a reward and challenge system that
                motivates travelers to actively participate. The entire system
                is gamified through NFTs and community rewards. Users build the
                level of their user profile and earn unique NFTs for their
                journeys.
              </p>
              <p className="about_para text-white fw-semibold atm_font ">
                Wanderlust and its travel platform represent a new way to
                explore the world, connect travelers, and use modern technology
                to create unforgettable experiences.
              </p>
              </div>
            </div>
        </div> */}
      </div>
    </div>
  );
}
