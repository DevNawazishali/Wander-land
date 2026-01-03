import React from 'react'
import "./Tokenomics.css"
import tkn from "../Assets/token_distrubution.png"
import com from "../Assets/commuity.png"
import mar from "../Assets/marketing.png"
import team from "../Assets/team.png"
import leq from "../Assets/leq.png"
import air from "../Assets/air.png"
import staking from "../Assets/staking.png"
import dex from "../Assets/dex.png"
import toknomcis from "../Assets/tkn_pic.png"
import pre from "../Assets/pre.png"
export default function Tokenomics() {
  return (
    <div className='Tokenomics'>
        <div className="container">
        <div className='d-flex justify-content-center'>
            {/* <img src={toknomcis} className='' style={{width:"300px"}} alt="" /> */}
        </div>
        <h1 className='head_main tkn_head atm_font text-center mt-3  mb-0 '>Tokenomics</h1>
        <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col-md-10 col-xxl-8">
                    <div className="tokenomics_main_box">
                    <div className="inner_shadow">

                   
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <h3 className='atm_font tkn_distrub'>Token distribution</h3>
                                <img src={tkn} className='w-100 mt-2' alt="Token distribution" />
                            </div>

                            <div className="col-md-6 mt-3 mt-md-0">
                                <div className="row">
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box p-0">
                                       
                                     
                                            <div>
                                                <img src={com} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Community</h6>
                                                <p className='atm_font para_tkn'>21,000,000 WLT</p>
                                            </div>
                                            </div>
                                        
                                    </div>
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={mar} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Marketing</h6>
                                                <p className='atm_font para_tkn'>5,000,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={team} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Team</h6>
                                                <p className='atm_font para_tkn'>5,000,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={leq} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Cex liquidity</h6>
                                                <p className='atm_font para_tkn'>10,000,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={air} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Airdrop</h6>
                                                <p className='atm_font para_tkn'>1,482,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={staking} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Staking</h6>
                                                <p className='atm_font para_tkn'>18,482,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={pre} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Presale</h6>
                                                <p className='atm_font para_tkn'>169,133,984 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-6 mt-2 px-1">
                                        <div className="tkn_box">
                                            <div>
                                                <img src={dex} className='w-100' alt="" />
                                            </div>
                                            <div className="tkn_content">
                                                <h6 className='tkn_box_head atm_font'>Dex liquidity</h6>
                                                <p className='atm_font para_tkn'>40,000,000 WLT</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            
        </div>
    </div>
  )
}
