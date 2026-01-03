// ** WEB3 Imports
import { useState, useEffect } from "react";
import {
  useContractRead,
  useContractWrite,
  useWaitForTransaction,
} from "wagmi";
import { toast } from "react-hot-toast";
import { preSale_Contract_ABI, preSale_Contract_Address } from "../utilies/constant";

const useContractBuyToken = (plan,toastText) => {
  //fundTransfer
  const {
    isError: isBuySentError,
    data: buySentTx,
    isLoading: isbuyTokenSentTxInProgress,
    isSuccess: isBuyTokenTxSent,
    write: buyTokens,
    error: buySentError,
  } = useContractWrite({
    address: preSale_Contract_Address,
    abi: preSale_Contract_ABI,
    functionName: plan==0 ? "buy": "buyForUsdt",
  });

  const {
    isLoading: isBuyTokenTxInProgress,
    isSuccess: isBuyCompleted,
    isError: isBuyError,
    error: BuyTxError,
  } = useWaitForTransaction({
    hash: buySentTx?.hash,
  });

  useEffect(() => {
    if (isBuySentError) {
      toast.error(buySentError.name, {
        duration: 5000,
      });
    }
  }, [isBuySentError]);

  useEffect(() => {
    if (isBuyError) {
      toast.error(BuyTxError.name, {
        duration: 5000,
      });
    }
  }, [isBuyError]);

  useEffect(() => {
    if (isBuyCompleted) {
      toast.success(toastText, {
        duration: 5000,
      });
    }
  }, [isBuyCompleted]);

  return {
    //fundTransfer
    isBuySentError,
    buySentError,
    buySentTx,
    isbuyTokenSentTxInProgress,
    isBuyTokenTxInProgress,
    isBuyTokenTxSent,
    buyTokens,
    isBuyCompleted,
    isBuyError,
    BuyTxError
  };
};
export default useContractBuyToken;
