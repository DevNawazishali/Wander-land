import React from "react";
import "./FAQ.css";
import Accordion from "react-bootstrap/Accordion";
import faq_head from "../Assets/faq_mobile.png"
import faq_head1 from "../Assets/faq_head.png"

export default function FAQ() {
  return (
    <div className="FAQ_main" id="faq">
      <div className="">
      <img src={faq_head} className="w-100 d-block d-md-none" alt="" />
      <img src={faq_head1} className="w-100 d-none d-md-block" alt="" />
        {/* <h1 className="head_main atm_font text-center mb-0 ">Faq</h1> */}
      </div>

      <div className="container fa_question">
        <div className="row justify-content-center">
          <div className="col-xxl-8 col-md-10">
          <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="10">
            <Accordion.Header className="atm_font">
              What is Wanderlust?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                Wanderlust is an innovative social utility token (WLT), inspired
                by a passion for travel and exploring the world. This
                decentralized cryptocurrency project connects travelers from
                around the globe through its platform.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1" className="mt-1 ">
            <Accordion.Header className="atm_font">
              What is the Wanderlust platform?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                The Wanderlust platform is a social space designed to connect
                people on their travels. Users can communicate, share
                experiences, write reviews, and purchase services through the
                marketplace. By participating in challenges and competitions,
                they can earn NFTs and community rewards in the form of WLT
                tokens.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2" className="mt-1 ">
            <Accordion.Header className="atm_font">
              When will the Wanderlust platform be launched?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                The Wanderlust social platform will be launched in the 4th phase
                of the project, alongside listings on additional centralized
                exchanges (CEX).
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3" className="mt-1 ">
            <Accordion.Header className="atm_font">
              How long does the presale last?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                The presale takes place in 20 phases. After the final phase
                ends, there will be final preparations, and the Wanderlust token
                will be launched 5 days after the conclusion of the last phase.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="4" className="mt-1 ">
            <Accordion.Header className="atm_font">
              When will I receive my tokens?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                After the presale ends and the token is listed on DEX/CEX
                exchanges, you can claim your tokens using the "claim" button
                available in the sales widget on the main page
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="5" className="mt-1 ">
            <Accordion.Header className="atm_font">
              What are the transaction fees after the launch?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                Transaction fees will be 0.1% for both buying and selling, which
                will contribute to the maintenance of the platform.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="6" className="mt-1 ">
            <Accordion.Header className="atm_font">
              When will the airdrop be launched?
            </Accordion.Header>
            <Accordion.Body>
              <p className="acc_para atm_font">
                The airdrop is active from the 1st phase of the presale. After
                the presale ends, you can claim your reward via the "airdrop"
                link in the navigation panel and the "claim" button. Rewards
                will be distributed to 100 randomly selected participants.
              </p>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
