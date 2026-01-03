// ** WEB3 Imports
import { useContractWrite, useWaitForTransaction } from "wagmi";

import { toast } from "react-hot-toast";
import { useEffect } from "react";

const useApproveTokens = (contractAddress,contractAbi) => {
  //approve contract

  const {
    isError: isApproveSentError,
    data: approveSentTx,
    isLoading: isApprovekgcTxInProgress,
    isSuccess: isApproveKgcTxSent,
    write: approveTokens,
    error: approveSentError,
  } = useContractWrite({
    address: contractAddress,
    abi: contractAbi,
    functionName: "approve",
  });
  const {
    isLoading: isApprovalTokensWaiting,
    isSuccess: isApprovalCompleted,
    isError: isApprovalError,
    error: approvalTxError,
  } = useWaitForTransaction({
    hash: approveSentTx?.hash,
  });

  useEffect(() => {
    if (isApproveSentError) {
      toast.error(approveSentError.name, {
        duration: 5000,
      });
    }
  }, [isApproveSentError]);

  useEffect(() => {
    if (isApprovalError) {
      toast.error(approvalTxError.name, {
        duration: 5000,
      });
    }
  }, [isApprovalError]);

  useEffect(() => {
    if (isApprovalCompleted) {
      toast.success("Approve Tokens Successful", {
        duration: 5000,
      });
    }
  }, [isApprovalCompleted]);

  return {
    //approve
    isApproveSentError,
    approveSentTx,
    isApprovekgcTxInProgress,
    isApproveKgcTxSent,
    approveTokens,
    isApprovalCompleted,
    isApprovalError,
    isApprovalTokensWaiting,
    approveSentError,
    approvalTxError
  };
};

export default useApproveTokens;
