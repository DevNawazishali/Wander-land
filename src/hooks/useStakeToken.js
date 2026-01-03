// ** WEB3 Imports
import { useState, useEffect } from "react";
import {
    useContractRead,
    useContractWrite,
    useWaitForTransaction,
} from "wagmi";
import { toast } from "react-hot-toast";
import { preSale_Contract_ABI, preSale_Contract_Address, Staking_Abi, Staking_Address } from "../utilies/constant";

const useContractStakeToken = (funcName, contractAddress, contractAbi, toastText) => {
    //fundTransfer
    const {
        isError: isStakeSentError,
        data: stakeSentTx,
        isLoading: isStakeTokenSentTxInProgress,
        isSuccess: isStakeTokenTxSent,
        write: StakeTokens,
        error: stakeSentError,
    } = useContractWrite({
        address: contractAddress,
        abi: contractAbi,
        functionName: funcName,
    });

    const {
        isLoading: isStakeTokenTxInProgress,
        isSuccess: isStakeCompleted,
        isError: isStakeError,
        error: stakeTxError,
    } = useWaitForTransaction({
        hash: stakeSentTx?.hash,
    });

    useEffect(() => {

        if (isStakeSentError) {
            toast.error(stakeSentError.name, {
                duration: 5000,
            });
        }
    }, [isStakeSentError]);

    useEffect(() => {
        if (isStakeError) {
            toast.error(stakeTxError.name, {
                duration: 5000,
            });
        }
    }, [isStakeError]);

    useEffect(() => {
        if (isStakeCompleted) {
            toast.success(toastText, {
                duration: 5000,
            });
        }
    }, [isStakeCompleted]);

    return {
        //fundTransfer
        isStakeSentError,
        stakeSentError,
        stakeSentTx,
        isStakeTokenSentTxInProgress,
        isStakeTokenTxInProgress,
        isStakeTokenTxSent,
        StakeTokens,
        isStakeCompleted,
        isStakeError,
        stakeTxError
    };
};
export default useContractStakeToken;
