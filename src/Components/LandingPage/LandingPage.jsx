import React, { useEffect, useState } from "react";
import "./LandingPage.css";
import phase_1 from "../Assets/Stages.png";
import Countdown from "react-countdown";
import presle_dots from "../Assets/presale_dots.png";
import bnb_logo from "../Assets/bnb.png";
import USDT_logo from "../Assets/USDT.png";
// import Countdown from 'react-countdown';
import StakingPopUp from "../StakingPopUp/StakingPopUp";
import Presale_widget from "../Presale_widget/Presale_widget";
import useGetLiveTokens from "./getReadValue";
import {
  preSale_Contract_ABI,
  preSale_Contract_Address,
  USDT_Contract_Abi,
  USDT_Contract_Address,
  Token_Abi,
  Token_Address,
} from "../../utilies/constant";
import { useAccount, useBalance } from "wagmi";
import useGetTokenLiveValue from "./GetTokenLiveValue";
import useApproveTokens from "../../hooks/useApproveTokens";
import { ethers } from "ethers";
import useContractBuyToken from "../../hooks/useBuyToken";
import Web3 from "web3";

import toast from "react-hot-toast";
import useContractStakeToken from "../../hooks/useStakeToken";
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
            <h6 className="main_days atm_font text-white">{days}</h6>
            <p className="days_counss text-white atm_font mb-0">Days</p>
          </div>
        </div>
        <div className="col-3 pe-1 ps-0  ">
          <div className="timmer_box text-center">
            <h6 className="main_days atm_font text-white">{hours}</h6>
            <p className="days_counss text-white atm_font mb-0">Hours</p>
          </div>
        </div>
        <div className="col-3 pe-1 ps-0">
          <div className="timmer_box text-center">
            <h6 className="main_days atm_font text-white">{minutes}</h6>
            <p className="days_counss text-white atm_font mb-0">Mins </p>
          </div>
        </div>
        <div className="col-3 pe-1 ps-0">
          <div className="timmer_box text-center">
            <h6 className="main_days atm_font text-white">{seconds}</h6>
            <p className="days_counss text-white atm_font mb-0">Secs</p>
          </div>
        </div>
      </div>
    );
  }
};

export default function LandingPage() {
  const { address } = useAccount();
  const [stakemodalShow1, stakesetModalShow1] = useState(false);
  const [plan, setplan] = useState(0);
  const [getBalance, setgetBalance] = useState(0);
  const [getBNB_value, setgetBNB_value] = useState("");
  const [showToken, setshowToken] = useState(0);
  const [spinner, setspinner] = useState(false);
  const [usdtBalanceOf, setusdtBalanceOf] = useState(0);
  const [claimable, setclaimable] = useState(0);
  const [totaltokenSold, settotalTokenSold] = useState(0);

  const webSupply = new Web3("https://api.zan.top/bsc-testnet");

  const { data, isError, isLoading } = useBalance({
    address,
  });

  const { TokenBalance } = useGetLiveTokens(
    address,
    USDT_Contract_Address,
    USDT_Contract_Abi,
    "balanceOf"
  );

  const { TokenLiveValue } = useGetTokenLiveValue(
    getBNB_value,
    preSale_Contract_Address,
    preSale_Contract_ABI,
    plan
  );
  const handleChange_value = (e) => {
    setgetBNB_value(e.target.value);
  };

  const {
    approveTokens,
    isApprovalCompleted,
    isApprovekgcTxInProgress,
    isApprovalTokensWaiting,
    isApproveKgcTxSent,
    isApproveSentError,
    approveSentError,
    isApprovalError,
    approvalTxError,
  } = useApproveTokens(USDT_Contract_Address, USDT_Contract_Abi);

  const {
    buyTokens,
    buySentTx,
    isbuyTokenSentTxInProgress,
    isBuyTokenTxInProgress,
    isBuyTokenTxSent,
    isBuyCompleted,
    isBuySentError,
    buySentError,
    isBuyError,
    BuyTxError,
  } = useContractBuyToken(plan,"Purchase Successful");
  const {
    StakeTokens: claim,
    isStakeTokenSentTxInProgress: isClaimTokenSentTxInProgress,
    isStakeTokenTxInProgress: isClaimTxInProgress,
  } = useContractStakeToken(
    "claim",
    preSale_Contract_Address,
    preSale_Contract_ABI,
    "Claim Successful"
  );

  const handleClaim = () => {
    if (address) {
      claim({
        args: [],
        from: address,
      });

    } else {
      toast.error("Connect Wallet First");
    }
  };
  const handlesubmit = async () => {
    if (address) {
      if (plan == 0) {
        buyTokens({
          args: [ethers.utils.parseEther(TokenLiveValue)],
          value: ethers.utils.parseEther(getBNB_value),
          from: address,
        });

      } else {
        approveTokens({
          args: [
            preSale_Contract_Address,
            ethers.utils.parseEther(`${getBNB_value}`),
          ],
          from: address,
        });
      }
    } else {
      toast.error("Connect Wallet First");
    }
  };

  const balanceOf = async () => {
    try {
      let ContractOf = new webSupply.eth.Contract(
        preSale_Contract_ABI,
        preSale_Contract_Address
      );

      let totalTokenSold = await ContractOf.methods.tokensSold().call();
      totalTokenSold = webSupply.utils.fromWei(totalTokenSold.toString());
      settotalTokenSold(totalTokenSold);

      if (address) {
        let claimable_balance = await ContractOf.methods
          .tokensToClaim(address)
          .call();
        claimable_balance = webSupply.utils.fromWei(
          claimable_balance.toString()
        );
        setclaimable(claimable_balance.toString());
      }
    } catch (error) {
      console.log(error);
    }
  };



  useEffect(() => {
    if (isApprovalCompleted) {
      buyTokens({
        args: [ethers.utils.parseEther(TokenLiveValue)],
        from: address,
      });
    }
  }, [isApprovalCompleted]);
  useEffect(() => {
    setInterval(() => {
      balanceOf();
    }, 10000);
  }, [address]);

  return (
    <section className="LandingPage">
      <div className="container">
        <div className="stages_boxes mb-4 d-grid d-md-none">
          <div className="stage_box s_phase atm_font">Phase 1</div>

          <div className="oter_part">
            <div
              className="stage_box atm_font"
              style={{ padding: "12px 20px", height: "64px" }}
            >
              Phase 2
            </div>
          </div>

          <div className="stage_box s_phase atm_font">Phase 3</div>

          <div className="stage_box s_phase atm_font">Phase 4</div>

          <div className="stage_box s_phase atm_font">Phase 5</div>

          <div className="stage_box s_phase atm_font">Phase 6</div>

          <div className="stage_box s_phase atm_font">Phase 7</div>
        </div>
        <div className="row">
          <div className="col-md-8 col-xl-8 col-xxl-7">
            <div className="landing_box">
              <div className="inner_landing">
                <div className="row">
                  <div className="col-md-5">
                    <div className="d-flex justify-content-center">
                      <div className="oter_part">
                        <div
                          className="stage_box stg_p1 atm_font"
                          style={{ padding: "12px 20px", height: "64px" }}
                        >
                          Phase 2
                        </div>
                      </div>
                      {/* <img src={phase_1} className='stages' alt="" /> */}
                    </div>
                    <div className="stages_content  mt-3">
                      <h5 className="fw-bold  text-white atm_font mb-0">
                        1 stage before the start of the pre-sale:
                      </h5>

                      <p className="text-white atm_font  fs-6 mb-0 mt-xl-4 mt-xxl-4 text-white land_para ">
                        “Alex founded Wanderlust cryptocurrency and went on his
                        first trip to Bali, India. After arriving in Bali, he
                        begins to build a community around his cryptocurrency.
                        This phase symbolizes the beginning of his adventure
                        where he tests the capabilities and functionality of the
                        Wanderlust in the real world. Join us on this exciting
                        journey!” 
                      </p>
                    </div>
                  </div>
                  <div className="col-md-7 mt-3 mt-md-0">
                    <div className="timer_box">
                      <div className="inner_pres">
                        <div className="bb_b">
                          <h1 className="count_preslae atm_font text-white fw-bold text-start fs-5 mb-0">
                            Phase 2 Ends in
                          </h1>
                        </div>

                        <div className="timer_count">
                          <Countdown
                            date={parseInt("1729324998") * 1000}
                            renderer={renderer}
                          />

                          <div className="bb_b pt-0"></div>

                          <div className="first_phase_box  mt-3 py-1">
                            <p className="mb-0 atm_font text-center ">
                              {" "}
                              <span className="fw-bold fs-5 text-white">
                                {" "}
                                First phase{" "}
                              </span>{" "}
                              <span className="fw-normal text-white">
                                listing price - $0.017
                              </span>
                            </p>
                          </div>

                          <div className="progress_bar text-center text-white">
                            <div className="inner_progres text-center text-white"></div>
                            <span className="fw-normal mb-0 until_text fw-bold ">
                              Until the presale launch
                            </span>
                          </div>

                          <p className="text-white fs-5 mt-2 text-center atm_font">
                            Your purchased $ WLT={" "}
                            {parseFloat(claimable).toFixed(4)}
                          </p>

                          <h1 className="text-white one_wond fs-5 fw-bold atm_font text-center ">
                            1 $ WLT= $0.00022
                          </h1>
                          <div className="row justify-content-center mt-3">
                            <div className="col-6">
                              <button
                                className={` atm_font d-flex align-items-center gap-1 text-white fw-bold justify-content-center ${
                                  plan === 0 ? "coin_btn" : "coin_btn_unative"
                                }`}
                                onClick={() => {
                                  setplan(0);
                                }}
                                // style={{
                                //   backgroundColor: plan == 0 ? "#000" : "",
                                //   color: plan == 0 ? "#00b1ef" : "",
                                // }}
                              >
                                <img
                                  src={bnb_logo}
                                  style={{ width: "18px", height: "18px" }}
                                  alt=""
                                />{" "}
                                BNB
                              </button>
                            </div>
                            <div className="col-6">
                              <button
                                className={` atm_font d-flex align-items-center gap-1 text-white fw-bold justify-content-center ${
                                  plan === 1 ? "coin_btn" : "coin_btn_unative"
                                }`}
                                // style={{
                                //   backgroundColor: plan == 1 ? "#000" : "",
                                //   color: plan == 1 ? "#00b1ef" : "",
                                // }}
                                onClick={() => {
                                  setplan(1);
                                }}
                              >
                                {" "}
                                <img
                                  src={USDT_logo}
                                  style={{ width: "18px", height: "18px" }}
                                  alt=""
                                />{" "}
                                USDT
                              </button>
                            </div>
                          </div>
                          <p className="atm_font text-white mt-3 fw-semibold text-center">
                            Your Balance ={" "}
                            {plan == 0 ? (
                              <>
                                {Number(data?.value) /
                                  Number(1000000000000000000)}
                              </>
                            ) : (
                              <>{parseFloat(TokenBalance).toFixed(2)}</>
                            )}
                            {plan == 0 ? " BNB" : plan == 1 ? " USDT" : ""}
                          </p>

                          <div className="row">
                            <div className="col-6">
                              <div className="d-flex align-items-center justify-content-between">
                                <p className="text-white mb-0 atm_font amt_size ">
                                  Amount in
                                  <span className="fw-bold ms-1">
                                    {plan == 0
                                      ? "BNB"
                                      : plan == 1
                                      ? "USDT"
                                      : ""}
                                  </span>{" "}
                                </p>
                                <button
                                  className="MaxBtn atm_font text-white fw-bold fs-6 "
                                  onClick={() => {
                                    if (plan == 0) {
                                      let balance =
                                        Number(data?.value) /
                                        Number(1000000000000000000);

                                      setgetBNB_value(
                                        balance > 0
                                          ? Number(balance) - Number(0.0001)
                                          : 0
                                      );
                                    } else {
                                      setgetBNB_value(
                                        TokenBalance !== "0"
                                          ? Number(TokenBalance) -
                                              Number(0.0001)
                                          : 0
                                      );
                                    }
                                  }}
                                >
                                  MAX
                                </button>
                              </div>
                              <div className="position-relative d-flex align-items-center">
                                <input
                                  type="text"
                                  className="presale_input atm_font fw-bold"
                                  placeholder="0"
                                  value={getBNB_value}
                                  onChange={handleChange_value}
                                />
                                <img
                                  src={plan == 0 ? bnb_logo : USDT_logo}
                                  className="iput_logo"
                                  style={{ width: "18px", height: "18px" }}
                                  alt=""
                                />
                              </div>
                            </div>
                            <div className="col-6">
                              <div className="d-flex align-items-center justify-content-between">
                                <p className="text-white mb-0 atm_font amt_size ">
                                  Receive
                                  <span className="fw-bold ms-1">
                                    $ WLTCoin
                                  </span>{" "}
                                </p>
                              </div>
                              <div className="position-relative d-flex align-items-center mt-2 mt-md-0">
                                <input
                                  type="text"
                                  className="presale_input atm_font fw-bold"
                                  placeholder="0"
                                  value={parseFloat(TokenLiveValue).toFixed(7)}
                                />
                                {/* <img src={logo} className='iput_logo' style={{width:"18px",height:"18px"}} alt="" /> */}
                              </div>
                            </div>
                          </div>

                          <button
                            className="coin_btn mt-3 atm_font fw-semibold text-white text-center"
                            onClick={handlesubmit}
                          >
                            {isApprovekgcTxInProgress
                              ? "Approving Tokens..."
                              : isApprovalTokensWaiting
                              ? "Approving Tokens..."
                              : isbuyTokenSentTxInProgress
                              ? "Buying Tokens..."
                              : isBuyTokenTxInProgress
                              ? "Transaction is in Progress, Please wait!"
                              : " Buy Now"}
                          </button>

                          {/* <button
                            className="coin_btn mt-3 atm_font fw-semibold text-white text-center"
                            onClick={handleClaim}
                          >
                            {isClaimTokenSentTxInProgress
                              ? "Loading..."
                              : isClaimTxInProgress
                              ? "Transaction is in Progress, Please wait!"
                              : "Claim"}
                          </button> */}

                          {/* <button
                        className="coin_btn mt-3 atm_font fw-semibold text-white text-center"

                        onClick={() => {
                          handleClaim();
                        }}
                        disabled={
                          isClaimTokenSentTxInProgress || isClaimTxInProgress
                        }
                      >
                        {isClaimTokenSentTxInProgress
                          ? "Approving Transaction..."
                          : isClaimTxInProgress
                          ? "Transaction is in Progress, Please wait!"
                          : " Claim"}
                      </button> */}
                          <button
                            className="coin_btn mt-3 atm_font fw-semibold text-white text-center "
                            onClick={() => stakesetModalShow1(true)}
                          >
                            {" "}
                            Stake Now{" "}
                          </button>
                          <StakingPopUp
                            heading="Staking"
                            show={stakemodalShow1}
                            onHide={() => stakesetModalShow1(false)}
                          />

                          {/* <div className='last_content'>
                <h4 className='atm_font mb-0 text-white fw-semibold fs-5 mt-3 '>Our journey begins soon:</h4>
                <p className='text-white atm_font mb-0 mt-2 '>tokens will be available for 0.017! After listing, the price will be 0.1. Join us early and experience the benefits of a vibrant community platform. Get ready to embark on this exciting adventure!</p>
              </div> */}
                        </div>
                      </div>
                      <img src={presle_dots} className="prslae_dots" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <Presale_widget/> */}
        </div>

        <div className="stages_boxes d-none d-md-grid">
          <div className="stage_box s_phase atm_font">Phase 1</div>

          <div className="oter_part">
            <div
              className="stage_box stg_p1 atm_font"
              style={{ padding: "12px 20px", height: "64px" }}
            >
              Phase 2
            </div>
          </div>

          <div className="stage_box s_phase atm_font">Phase 3</div>

          <div className="stage_box s_phase atm_font">Phase 4</div>

          <div className="stage_box s_phase atm_font">Phase 5</div>

          <div className="stage_box s_phase atm_font">Phase 6</div>

          <div className="stage_box s_phase atm_font">Phase 7</div>
        </div>
      </div>
    </section>
  );
}
