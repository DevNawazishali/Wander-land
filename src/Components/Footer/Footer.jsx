import React from 'react'
import "./Footer.css"
import footer_logo from "../Assets/Logo.png"
import { FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import TermCondition from '../TermCondition/TermCondition';
import PrivacyPolicy from '../PrivacyPolicy/PrivacyPolicy';

export default function Footer() {
    const [modalShow, setModalShow] = React.useState(false);
    const [modalShow1, setModalShow1] = React.useState(false);
    return (
        <footer className='Footer'>
            <div className="container">
                <div className="row justify-content-center ">
                    <div className="col-md-10 col-xxl-8">
                        <div className="footer_main_box">
                            <div className="row justify-content-center">
                                <div className="col-md-6">
                                <div className='d-flex justify-content-center'>

                                    <img src={footer_logo} className='' style={{ width: "200px" }} alt="" />
                                </div>
                                </div>
                                {/* <div className="col-md-6 d-none d-md-block">
                                    <div className='d-flex gap-3 align-items-center justify-content-end'>

                                    

                                        <a onClick={() => setModalShow1(true)} className='footer_links atm_font'>privacy policy</a>
                                        <PrivacyPolicy
                                            show={modalShow1}
                                            onHide={() => setModalShow1(false)}
                                        />
                                    

                                        <a onClick={() => setModalShow(true)} className='footer_links atm_font'>terms of service</a>
                                       
                                        <TermCondition
                                            show={modalShow}
                                            onHide={() => setModalShow(false)}
                                        />

                                    </div>
                                </div> */}
                            </div>
                            <div className="row ">
                                <div className="col-md-7 ">
                                    <h6 className='atm_font descl mt-1'>DISCLAIMER</h6>
                                    <p className='f_para atm_font mb-0'>Investing in 'Wanderlust' is risky and may lead to loss of capital. Returns are not guaranteed. Not financial advice. Do your own research before invest.”</p>
                                </div>
                                <div className="col-md-5 d-none d-md-block">
                                    <div className='d-flex flex-column gap-3 align-items-center justify-content-end'>

                                        {/* <Link to="PrivacyPolicy" className='text-decoration-none footer_links'> */}

                                        <a onClick={() => setModalShow1(true)} className='footer_links atm_font'>privacy policy</a>
                                            <PrivacyPolicy
                                                show={modalShow1}
                                                onHide={() => setModalShow1(false)}
                                            />
                                        {/* </Link>  */}

                                        {/* <Link to="Term&condition" className='text-decoration-none footer_links'> */}

                                        <a onClick={() => setModalShow(true)} className='footer_links atm_font'>terms of service</a>
                                        {/* </Link>  */}
                                        <TermCondition
                                            show={modalShow}
                                            onHide={() => setModalShow(false)}
                                        />

                                    </div>
                                </div>
                                {/* <div className="col-md-5">
                                    <p className='f_para d-none d-md-block mb-0 atm_font fw-semibold ' >Copyright © 2024 Wanderlust. All Rights Reserved.</p>
                                </div> */}




                                <div className='d-flex d-md-none  justify-content-between align-items-end'>
                                    <div className='d-flex gap-2  flex-column align-items-start   justify-content-start'>

                                        <a onClick={() => setModalShow1(true)} className='footer_links mb-0 mt-3 atm_font'>privacy policy</a>
                                        <PrivacyPolicy
                                            show={modalShow1}
                                            onHide={() => setModalShow1(false)}
                                        />
                                        <a onClick={() => setModalShow(true)} className='footer_links atm_font'>terms of service</a>
                                        <TermCondition
                                            show={modalShow}
                                            onHide={() => setModalShow(false)}
                                        />
                                    </div>
                                    <div className='d-flex gap-2 '>
                                        <span className='nav_icons d-flex justify-content-center align-items-center ' style={{ background: "#FBF3DF" }}>
                                            <a href="https://discord.gg/KdvxXtf9Nm" className='text-decoration-none text-dark' target='_blank' >
                                                <FaDiscord className='fs-4' />
                                            </a>

                                        </span>
                                        <span className='nav_icons d-flex justify-content-center align-items-center ' style={{ background: "#FBF3DF" }}>
                                            <a href="https://x.com/Wanderlustcoin1" className="text-decoration-none text-dark" target="_blank">

                                                <FaXTwitter className='fs-4' />
                                            </a>

                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </footer>
    )
}
