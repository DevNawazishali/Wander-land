import React from 'react'
import "./Roadmap.css"
import line_par from "../Assets/Vector.png"
import rdp from "../Assets/rad_bg.png"
import left_road from "../Assets/left_road.png"
import right_road from "../Assets/right_road.png"
import road_head from "../Assets/raodmap_pic_head.png"
import phase_5 from "../Assets/phaase_5.png"
import road_head1 from "../Assets/mb_raod.png"
export default function Roadmap() {
    return (
        <>

        
        <section className='Roadmap d-block d-md-none d-xl-block' id='roadmap'>
            <div className="position-relative z-2 ">
                {/* <h1 className='head_main atm_font text-center mb-0 '>Roadmap</h1> */}
                <img src={road_head} className='w-100 d-none d-md-block' alt="" />
                <img src={road_head1} className='w-100 d-block d-md-none' alt="" />
            </div>
            <div className="container">


                <div className='d-flex justify-content-center    '>

                    <img src={line_par} className='line_adjustment  d-md-block' alt="" />


                </div>
                <div className="row phase_1 align-items-center mt-5">
                    <div className="col-md-6 col-xxl-5 pe-md-0">
                        <div className='d-flex align-items-center nrw_rod_map_card'>


                            <div className="roadmap_card desktop_indo">
                                <div className='bb_i ss'>
                                    {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                    <h1 className='phase_head atm_font mb-0'>    Phase 1</h1>

                                </div>
                                <div className='roadmap_content'>
                                    <p className='atm_font'>Alex comes up with the idea of ​​the Wanderlust project, which combines the passion for travel with blockchain technologies. It creates a smart contract for the Wanderlust cryptocurrency and actively gathers a community of enthusiasts. Together with a team of developers and supporters, he develops all the necessary components for the successful launch of the project and preparation for the token presale.</p>

                                </div>
                            </div>
                            <img src={left_road} className='left_img d-none d-md-block' alt="" />
                        </div>
                    </div>
                    <div className="col-md-1 d-none col-xxl-1 d-md-block ps-0">
                    </div>
                </div>

                <div className="row pahse_2 align-items-center justify-content-end mt-5">
                    {/* <div className="col-md-1  d-none d-md-block pe-0">
                    </div> */}
                    <div className="col-md-6 ">
                        <div className="d-flex align-items-center nrw_rod_map_card">
                            <img src={right_road} className='left_img d-none d-lg-block' alt="" />


                            <div className="roadmap_card phase_2_card">
                                <div className='bb_i ss'>
                                    {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                    <h1 className='phase_head atm_font mb-0'>    Phase 2</h1>

                                </div>
                                <div className='roadmap_content'>
                                    <p className='atm_font'>Everything has been completed, the pre-sale has now started and the Wanderlust token is fully launched. An airdrop is also running at the same time as the pre-sale, which will reward our community for their support and help spread awareness of the project. The project has undergone a thorough audit and is ready for widespread adoption. The community enthusiastically supports this innovative project that combines travel with blockchain technology.</p>

                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="row phase_3 align-items-center mt-5">
                    <div className="col-md-6 pe-md-0">
<div className="d-flex align-items-center nrw_rod_map_card">


                        <div className="roadmap_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 3</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>The presale and airdrop of the Wanderlust token have ended successfully and the token has been listed on the decentralized exchange DEX and two CEX. Liquidity on the DEX exchange has been locked for a to period of 5 years, which ensures stability and investor confidence. Now it is preparing to be introduced to other centralized CEX exchanges and the launch of the travel platform, which will bring new opportunities and strengthen the market position of the project.</p>

                            </div>
                        </div>
                        <img src={left_road} className='left_img d-none d-lg-block' alt="" />
</div>
                    </div>
                    {/* <div className="col-md-1  d-none d-md-block ps-0">
                    </div> */}
                </div>
                <div className="row phase_4 align-items-center justify-content-end mt-5">
                    <div className="col-md-1  d-none d-md-block pe-0">
                    </div>
                    <div className="col-md-6 ps-md-0">
<div className="d-flex align-items-center nrw_rod_map_card">
<img src={right_road} className='left_img d-none d-lg-block ' alt="" />


                        <div className="roadmap_card phase_4_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 4</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>Everything has been completed, the pre-sale has now started and the Wanderlust token is fully launched. An airdrop is also running at the same time as the pre-sale, which will reward our community for their support and help spread awareness of the project. The project has undergone a thorough audit and is ready for widespread adoption. The community enthusiastically supports this innovative project that combines travel with blockchain technology.</p>

                            </div>
                        </div>
                        </div>
                    </div>

                </div>
                <div className="row phase_5 align-items-center justify-content-center mt-5">
                    {/* <div className="col-md-1 pe-0">
                    </div> */}
                    <div className="col-md-5 ps-md-0">
<div className='nrw_rod_map_card'>

<div className='d-flex justify-content-center'>

                        <img src={phase_5} className='phase_5_dot d-none d-lg-block' alt="" />
</div>
                        <div className="roadmap_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 5</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>Thanks to a diverse and active community, the Wanderlust project has grown greatly and taken its place in the crypto community. The travel platform is regularly maintained and improved based on user feedback. New improvements are constantly being worked on to increase value and user experience. Wanderlust has become a recognized and respected part of the crypto world, where technology and passion for travel go hand in hand.</p>

                            </div>
                        </div>
                        </div>
                    </div>

                </div>
            </div>


           

        </section>

    <section className='Roadmap d-none d-md-block d-xl-none' id='roadmap'>
    <div className="tab_raod_map">
                <div className="container">
                    <div className="row">
                    <div className="col-md-6 col-xxl-5 pe-md-0">
                        <div className='d-flex align-items-center nrw_rod_map_card'>


                            <div className="roadmap_card desktop_indo">
                                <div className='bb_i ss'>
                                    {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                    <h1 className='phase_head atm_font mb-0'>    Phase 1</h1>

                                </div>
                                <div className='roadmap_content'>
                                    <p className='atm_font'>Alex comes up with the idea of ​​the Wanderlust project, which combines the passion for travel with blockchain technologies. It creates a smart contract for the Wanderlust cryptocurrency and actively gathers a community of enthusiasts. Together with a team of developers and supporters, he develops all the necessary components for the successful launch of the project and preparation for the token presale.</p>

                                </div>
                            </div>
                            <img src={left_road} className='left_img d-none d-xxl-block' alt="" />
                        </div>
                    </div>
                    <div className="col-md-6 ">
                        <div className="d-flex align-items-center nrw_rod_map_card">
                            <img src={right_road} className='left_img d-none d-xxl-block' alt="" />


                            <div className="roadmap_card phase_2_card">
                                <div className='bb_i ss'>
                                    {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                    <h1 className='phase_head atm_font mb-0'>    Phase 2</h1>

                                </div>
                                <div className='roadmap_content'>
                                    <p className='atm_font'>Everything has been completed, the pre-sale has now started and the Wanderlust token is fully launched. An airdrop is also running at the same time as the pre-sale, which will reward our community for their support and help spread awareness of the project. The project has undergone a thorough audit and is ready for widespread adoption. The community enthusiastically supports this innovative project that combines travel with blockchain technology.</p>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 mt-3 pe-md-0">
<div className="d-flex align-items-center nrw_rod_map_card">


                        <div className="roadmap_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 3</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>The presale and airdrop of the Wanderlust token have ended successfully and the token has been listed on the decentralized exchange DEX and two CEX. Liquidity on the DEX exchange has been locked for a to period of 5 years, which ensures stability and investor confidence. Now it is preparing to be introduced to other centralized CEX exchanges and the launch of the travel platform, which will bring new opportunities and strengthen the market position of the project.</p>

                            </div>
                        </div>
                        <img src={left_road} className='left_img d-none d-xxl-block' alt="" />
</div>
                    </div>
                    <div className="col-md-6 mt-3 ps-xxl-0">
<div className="d-flex align-items-center nrw_rod_map_card">
<img src={right_road} className='left_img d-none d-xxl-block ' alt="" />


                        <div className="roadmap_card phase_4_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 4</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>Everything has been completed, the pre-sale has now started and the Wanderlust token is fully launched. An airdrop is also running at the same time as the pre-sale, which will reward our community for their support and help spread awareness of the project. The project has undergone a thorough audit and is ready for widespread adoption. The community enthusiastically supports this innovative project that combines travel with blockchain technology.</p>

                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="col-md-6 mx-auto mt-3 ps-xxl-0">
<div className='nrw_rod_map_card'>

<div className='d-flex justify-content-center'>

                        <img src={phase_5} className='phase_5_dot d-none d-xxl-block' alt="" />
</div>
                        <div className="roadmap_card">
                            <div className='bb_i ss'>
                                {/* <img src={rdp} className='rdp_img' alt="" /> */}
                                <h1 className='phase_head atm_font mb-0'>    Phase 5</h1>

                            </div>
                            <div className='roadmap_content'>
                                <p className='atm_font'>Thanks to a diverse and active community, the Wanderlust project has grown greatly and taken its place in the crypto community. The travel platform is regularly maintained and improved based on user feedback. New improvements are constantly being worked on to increase value and user experience. Wanderlust has become a recognized and respected part of the crypto world, where technology and passion for travel go hand in hand.</p>

                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
    </section>
    
    </>
    )
}
