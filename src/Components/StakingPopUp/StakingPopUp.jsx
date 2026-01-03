import React, { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { IoCloseSharp } from "react-icons/io5";
import "./StakingPopUp.css";
import logo from "../Assets/Logo.png";
import { useAccount } from "wagmi";
import useGetLiveTokens from "../LandingPage/getReadValue";
import Web3 from "web3";
import {
  preSale_Contract_ABI,
  preSale_Contract_Address,
  Staking_Abi,
  Staking_Address,
  Token_Abi,
  Token_Address,
} from "../../utilies/constant";
import useContractStakeToken from "../../hooks/useStakeToken";
import { ethers } from "ethers";
import useApproveTokens from "../../hooks/useApproveTokens";
import toast from "react-hot-toast";
export default function StakingPopUp({ heading, ...props }) {
  const { address } = useAccount();
  const [getStakvalue, setgetStakvalue] = useState("");
  const [funcName, setfuncName] = useState("");
  const webSupply = new Web3("https://api.zan.top/bsc-testnet");

  const [stakedvalue, setstakedvalue] = useState(0);
  const [totalrewards, settotalrewards] = useState(0);

  const [stakeable, setstakeable] = useState(0);

  const { TokenBalance } = useGetLiveTokens(
    address,
    Token_Address,
    Token_Abi,
    "balanceOf"
  );

  const {
    StakeTokens,
    isStakeTokenSentTxInProgress,
    isStakeTokenTxInProgress,
    isStakeCompleted
  } = useContractStakeToken("stake", Staking_Address, Staking_Abi,"Stake Tokens Successful");

  const {
    StakeTokens: unStake,
    isStakeTokenSentTxInProgress: isUnStakeTokenSentTxInProgress,
    isStakeTokenTxInProgress: isUnStakeTokenTxInProgress,
    isStakeCompleted: isunStakeCompleted,
  } = useContractStakeToken("unstake", Staking_Address, Staking_Abi,"UnStake Successful");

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
  } = useApproveTokens(Token_Address, Token_Abi);

  const handlesubmit = () => {
    if (address) {
      approveTokens({
        args: [Staking_Address, ethers.utils.parseEther(`${getStakvalue}`)],
        from: address,
      });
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

      let ContractOfstaking = new webSupply.eth.Contract(
        Staking_Abi,
        Staking_Address
      );

      if (address) {
        let Staked_Balance = await ContractOfstaking.methods
          .stakes(address)
          .call();
        Staked_Balance = Staked_Balance[0];
        Staked_Balance = webSupply.utils.fromWei(Staked_Balance.toString());
        setstakedvalue(Staked_Balance);

        let stakeable_balance = await ContractOf.methods
          .tokensToClaim(address)
          .call();
        stakeable_balance = webSupply.utils.fromWei(
          stakeable_balance.toString()
        );
        setstakeable(stakeable_balance.toString());
      }

      let totalrewards_balance = await ContractOfstaking.methods
        .calculateRewardRealtime(address)
        .call();
      totalrewards_balance = webSupply.utils.fromWei(
        totalrewards_balance.toString()
      );
      settotalrewards(totalrewards_balance.toString());
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isApprovalCompleted) {
      StakeTokens({
        args: [ethers.utils.parseEther(getStakvalue)],
        from: address,
      });

    }
  }, [isApprovalCompleted]);

  useEffect(() => {
    setInterval(() => {
      balanceOf();
    }, 10000);
  }, [address]);

  const handleunstake = () => {
    if (address) {
      unStake({
        args: [],
        from: address,
      });
    } else {
      toast.error("Connect Wallet First");
    }
  };



  return (
    <div>
      <div className="">
        <Modal
          {...props}
          size="lg"
          aria-labelledby="contained-modal-title-vcenter"
          centered
          className="staking_pop_up_page"
        >
          {/* <Modal.Header className="pop_head_stick">
            <Modal.Title
              id="contained-modal-title-vcenter"
              className="atm_font head_main_pop text-center text-white fw-bold"
              style={{ fontSize: "32px" }}
            >
              {heading}
            </Modal.Title>
            <IoCloseSharp className="model_icon" onClick={props.onHide} />
          </Modal.Header> */}
          <div className='d-flex px-3 align-items-center pop_head_phase justify-content-between'>
<h6 className='atm_font mb-0 head_main_pop text-center text-white fw-bold'> {heading}</h6>
<IoCloseSharp className='model_icon'  onClick={props.onHide} />

                </div>
          <Modal.Body>
            <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="stake_box_pop_up">
                  <div className="d-flex justify-content-center">
                    <img src={logo} className="w-50" alt="" />
                  </div>
                  <div className="d-flex mt-2 justify-content-between">
                    <div>
                      <div>
                        <h4 className="atm_font text-white fs-6 ">
                          Staked Balance{" "}
                        </h4>
                        <p className="atm_font fs-6 fw-bold text-white">
                          {parseFloat(stakedvalue).toFixed(4)}
                        </p>
                      </div>

                      <div className=" mt-2">
                        <h4 className="atm_font text-white mb-0 fs-6 ">
                          Total Rewards{" "}
                        </h4>
                        <p className="text-white atm_font fs-6 fw-bold">
                          {parseFloat(totalrewards).toFixed(4)}{" "}
                          <sup>wandercoin</sup>
                        </p>
                      </div>

                      <button
                        className="coin_btn  atm_font fw-semibold text-white text-center"
                        style={{ width: "100%", marginTop: "3.7rem" }}
                        onClick={() => {
                          handleunstake();
                        }}
                        disabled={
                          isUnStakeTokenSentTxInProgress ||
                          isUnStakeTokenTxInProgress
                        }
                      >
                        {isUnStakeTokenSentTxInProgress
                          ? "Unstaking, Wait.."
                          : isUnStakeTokenTxInProgress
                          ? "Transaction is in Progress, Please wait!"
                          : " Unstake"}
                      </button>
                    </div>
                    <div>
                      <div>
                        <h4 className="atm_font text-white fs-6 ">
                          Your Stakeable{" "}
                        </h4>
                        <p className="atm_font fs-6 fw-bold text-white">
                          {parseFloat(stakeable).toFixed(4)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mt-3 mt-md-0 ">
                <div className="stake_box_pop_up">
                  <div className="d-flex justify-content-center">
                    <img src={logo} className="w-50" alt="" />
                  </div>
                  <div className="d-flex justify-content-between mt-2">
                    <h5 className="atm_font fs-5 text-white mb-0 ">
                      Stake Tokens
                    </h5>
                  </div>

                  <p className="atm_font text-white  ">
                    {" "}
                    Your Balance: {TokenBalance} $wanderlust Token
                  </p>

                  <p className="atm_font mb-0 text-white">Stake amount</p>
                  <div className="stake_in_box d-flex justify-content-between">
                    <input
                      type="text"
                      placeholder="0.00"
                      className="stake_input atm_font "
                      name=""
                      id=""
                      value={getStakvalue}
                      onChange={(e) => setgetStakvalue(e.target.value)}
                    />
                    <button
                      className="MaxBtn atm_font fw-bold text-white"
                      onClick={() => {
                        setgetStakvalue(
                          TokenBalance !== "0"
                            ? Number(TokenBalance) - Number(0.0001)
                            : 0
                        );
                      }}
                    >
                      MAX
                    </button>
                  </div>
                  <div className="d-flex justify-content-center">
                    <button
                      className="coin_btn   atm_font fw-semibold text-white text-center"
                      style={{ width: "100%", marginTop: "3.2rem" }}
                      onClick={() => (handlesubmit(), setfuncName("stake"))}
                      disabled={
                        isStakeTokenSentTxInProgress ||
                        isStakeTokenTxInProgress ||
                        isApprovalTokensWaiting ||
                        isApprovekgcTxInProgress
                      }
                    >
                      {isApprovekgcTxInProgress
                        ? "Approving Tokens..."
                        : isApprovalTokensWaiting
                        ? "Approving Tokens..."
                        : isStakeTokenSentTxInProgress
                        ? "Approving Transaction..."
                        : isStakeTokenTxInProgress
                        ? "Transaction is in Progress, Please wait!"
                        : " Stake Now"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
}
