import React, { useState } from "react";
import "./Header.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AiOutlineMenu } from "react-icons/ai";
import { RxCross2 } from "react-icons/rx";

import logo from "../Assets/Logo.png";
import { Link } from "react-router-dom";
import StakingPopUp from "../StakingPopUp/StakingPopUp";
import { useAccount, useNetwork, useSwitchNetwork } from "wagmi";
import { useWeb3Modal } from "@web3modal/wagmi/react";

export default function Header() {
  const [show, setShow] = useState(false);
  const [modalShow, setModalShow] = React.useState(false);
  const [airdropmodalShow, setairdropModalShow] = React.useState(false);
  const { chain } = useNetwork();
  const { chains, switchNetwork } = useSwitchNetwork();
  const { address } = useAccount();
  const { open } = useWeb3Modal();
  const handleClose = () => setShow(false);
  return (
    <div className="main_header">
      <Navbar collapseOnSelect expand="lg" className="nav_bg">
        <Container fluid className="mx-md-3">
          <Navbar.Brand href="#home" className="main_nav_logo">
            <Link to="/" className="text-decoration-none">
              <img src={logo} alt="logo" />
            </Link>
          </Navbar.Brand>
          <div className="d-flex gap-2 align-items-center">
          <button
                className="coin_btn d-block d-md-none  atm_font fw-semibold text-white text-center"
                style={{width:"145PX"}}
                  onClick={() =>
                    address
                      ? chain?.id == chains[0]?.id ||
                        chain?.id == chains[1]?.id ||
                        chain?.id == chains[2]?.id
                        ? open()
                        : switchNetwork?.(chains[0]?.id)
                      : open()
                  }
                >
                  {address ? (
                    chain?.id == chains[0]?.id ||
                    chain?.id == chains[1]?.id ||
                    chain?.id == chains[2]?.id ? (
                      address ? (
                        <>
                          {`${address?.substring(0, 6)}...${address?.substring(
                            address.length - 4
                          )}`}
                        </>
                      ) : (
                        <>Connect Wallet</>
                      )
                    ) : (
                      "Switch NetWork"
                    )
                  ) : (
                    <>Connect Wallet</>
                  )}
                </button>
         
          <span className="d-block d-lg-none" onClick={() => setShow(!show)}>
            {show ? (
              <>
                <RxCross2 className="text-dark fs-1" />{" "}
              </>
            ) : (
              <>
                <AiOutlineMenu className="text-dark fs-1" />
              </>
            )}
          </span>
          </div>
          {/* <Navbar.Toggle aria-controls="responsive-navbar-nav" /> */}
          <Navbar.Collapse
            id="responsive-navbar-nav"
            className={show ? "show" : ""}
          >
            <Nav className="me-auto">
              <Nav.Link onClick={() => setModalShow(true)}>staking</Nav.Link>
              <StakingPopUp
                heading="Staking"
                show={modalShow}
                onHide={() => setModalShow(false)}
              />
              <Nav.Link href="#about" onClick={handleClose}>
                about
              </Nav.Link>
              <Nav.Link href="#roadmap" onClick={handleClose}>
                roadmap
              </Nav.Link>
              <Nav.Link href="#faq" onClick={handleClose}>
                faq
              </Nav.Link>
              <Nav.Link href="#whitepaper" onClick={handleClose}>
                whitepaper
              </Nav.Link>
              <Nav.Link href="#audit" onClick={handleClose}>
                audit
              </Nav.Link>

              <Nav.Link onClick={() => setairdropModalShow(true)}>
                aidrop
              </Nav.Link>
              <StakingPopUp
                heading="Airdrop"
                show={airdropmodalShow}
                onHide={() => setairdropModalShow(false)}
              />
            </Nav>
            <Nav className="d-flex justify-content-end  flex-row my-2 my-md-0  gap-2 gap-md-1">
              <div className="nav_social order-2 order-md-1 d-flex gap-2 align-items-center">

                <span className="nav_icons d-flex justify-content-center align-items-center ">
                  <a
                    href="https://discord.gg/KdvxXtf9Nm"
                    className="text-decoration-none text-dark"
                    target="_blank"
                  >
                    <FaDiscord className="fs-4" />
                  </a>
                </span>
                <span className="nav_icons d-flex justify-content-center align-items-center ">
                  <a
                    href="https://x.com/Wanderlustcoin1"
                    className="text-decoration-none text-dark"
                    target="_blank"
                  >
                    <FaXTwitter className="fs-4" />
                  </a>
                </span>

                <button
                className="coin_btn d-none d-md-block  atm_font fw-semibold text-white text-center"
                style={{width:"auto"}}
                  onClick={() =>
                    address
                      ? chain?.id == chains[0]?.id ||
                        chain?.id == chains[1]?.id ||
                        chain?.id == chains[2]?.id
                        ? open()
                        : switchNetwork?.(chains[0]?.id)
                      : open()
                  }
                >
                  {address ? (
                    chain?.id == chains[0]?.id ||
                    chain?.id == chains[1]?.id ||
                    chain?.id == chains[2]?.id ? (
                      address ? (
                        <>
                          {`${address?.substring(0, 6)}...${address?.substring(
                            address.length - 4
                          )}`}
                        </>
                      ) : (
                        <>Connect Wallet</>
                      )
                    ) : (
                      "Switch NetWork"
                    )
                  ) : (
                    <>Connect Wallet</>
                  )}
                </button>
              </div>
              {/* <button className='connect_wallet order-1 order-md-2 atm_font fw-bold text-white ms-3'>connect the wallet</button> */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}
