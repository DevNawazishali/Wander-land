import React from 'react'
import "./Presale_widget.css"
import bnb_logo from "../Assets/bnb.png"
import USDT_logo from "../Assets/USDT.png"
import Countdown from 'react-countdown';
import StakingPopUp from '../StakingPopUp/StakingPopUp';
const Completionist = () => {
    // window.location.reload();
    return <></>;
  };
  const renderer = ({ days, hours, minutes, seconds, completed }) => {
    // console.log("renderer",items);
    if (completed) {
      return <Completionist />;
    } else {
      return (
        <div className="row counter_row mt-3">

                                               
        <div className="col-3 pe-1 ps-0 ">
            <div className="timmer_box text-center">
                <h6 className='main_days atm_font text-white'>{days}</h6>
                <p className='days_counss text-white atm_font mb-0'>Days</p>
            </div>
        </div>
        <div className="col-3 pe-1 ps-0  ">
            <div className="timmer_box text-center">
                <h6 className='main_days atm_font text-white'>{hours}</h6>
                <p className='days_counss text-white atm_font mb-0'>Hours</p>
            </div>
        </div>
        <div className="col-3 pe-1 ps-0">
            <div className="timmer_box text-center">
                <h6 className='main_days atm_font text-white'>{minutes}</h6>
                <p className='days_counss text-white atm_font mb-0'>
                Mins </p>
            </div>
        </div>
        <div className="col-3 pe-1 ps-0">
            <div className="timmer_box text-center">
                <h6 className='main_days atm_font text-white'>{seconds}</h6>
                <p className='days_counss text-white atm_font mb-0'>Secs</p>
            </div>
        </div>


        </div>
      );
    }
  };

export default function Presale_widget() {
    const [stakemodalShow1, stakesetModalShow1] = React.useState(false);

    return (
        <div className='Presale_widget'>
            <div className="col-md-5">
                <div className="presale_box">
                    <div className="inner_presale_box">
                    <button className='coin_btn  atm_font fw-semibold text-white text-center '> Connect wallet</button>

                    <Countdown
                date={parseInt("1729324998") * 1000}
                renderer={renderer}
              />
                        <h6 className='atm_font pres_head mt-3 text-center'>$Wanderlust  Coin Presale is Live!</h6>

                        <p className='text-center text-white fw-semibold fs-6'> <span className='fw-bold atm_font'>

                            USDT Raised:  </span>   $406.3938 / $1,000,000</p>

                        <div className="progress_bar mt-2">
                            <div className="iner_pro" style={{ width: "0.0406393%" }} />
                        </div>

                        <p className='text-white fs-5 mt-2 text-center atm_font'>Your purchased Wanderlust = 0.0000</p>

                        <h1 className='text-white one_wond fs-5 fw-bold atm_font text-center '>1 Wanderlust = $0.00022</h1>
                        <div className="row justify-content-center mt-3">
                            <div className="col-4">
                                <button className='coin_btn atm_font d-flex align-items-center gap-1 text-white fw-bold  justify-content-center '> <img src={bnb_logo} style={{width:"18px",height:"18px"}} alt="" /> BNB</button>
                            </div>
                            <div className="col-4">
                                <button className='coin_btn atm_font d-flex align-items-center gap-1 text-white fw-bold  justify-content-center '> <img src={USDT_logo} style={{width:"18px",height:"18px"}} alt="" /> USDT</button>
                            </div>
                        </div>
                         <p className='atm_font text-white mt-3 fw-semibold text-center'>Your Balance = 0.000 BNB</p>

                       <div className="row">
                        <div className="col-6">
                        <div className='d-flex align-items-center justify-content-between'>
                         <p className='text-white mb-0 atm_font amt_size '>Amount in
                         <span className='fw-bold ms-1'>
                         BNB
                         </span> </p>
                         <button className='MaxBtn atm_font text-white fw-bold fs-6 '>MAX</button>

                         </div>
                         <div className='position-relative d-flex align-items-center'>

                         <input type="text" className='presale_input atm_font fw-bold' placeholder='0' />
                         <img src={bnb_logo} className='iput_logo' style={{width:"18px",height:"18px"}} alt="" />
                         </div>
                        </div>
                        <div className="col-6">
                        <div className='d-flex align-items-center justify-content-between'>
                         <p className='text-white mb-0 atm_font amt_size '>Receive 
                         <span className='fw-bold ms-1'>
                         Wanderlust Coin
                         </span> </p>
                       

                         </div>
                         <div className='position-relative d-flex align-items-center mt-2 mt-md-0'>

                         <input type="text" className='presale_input atm_font fw-bold' placeholder='0' />
                         {/* <img src={logo} className='iput_logo' style={{width:"18px",height:"18px"}} alt="" /> */}
                         </div>
                        </div>
                       </div>

                       <button className='coin_btn mt-3 atm_font fw-semibold text-white text-center '> Buy Now </button>
                       <button className='coin_btn mt-3 atm_font fw-semibold text-white text-center ' onClick={() => stakesetModalShow1(true)}  > Stake Now </button>
                       <StakingPopUp  
                       heading="Staking"  
                                            show={stakemodalShow1}
                                            onHide={() => stakesetModalShow1(false)}
                                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
