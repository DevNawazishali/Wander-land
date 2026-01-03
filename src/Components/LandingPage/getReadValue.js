// ** WEB3 Imports
import { useState, useEffect } from "react";
import { useContractRead } from "wagmi";
import { ethers } from "ethers";

const useGetLiveTokens = (usdcTokens,contractAddress,contractAbi,funName) => {
  const [TokenBalance, setTokenBalance] = useState(null);

  const {
    data: liveRate,
    isSuccess: isOneKgcTokenCompletedF,
    refetch,
  } = useContractRead({
    address: contractAddress,
    abi: contractAbi,
    functionName: funName,
    args: [usdcTokens],
    enabled:!!usdcTokens
  });
  useEffect(() => {
    if (liveRate) {
      if(funName=="stakes"){
        setTokenBalance(liveRate);

      }else{
        setTokenBalance(ethers.utils.formatUnits(liveRate || 0, "ether"));
      }

    }else if(!usdcTokens){
      setTokenBalance(0)
    }else {
      setTokenBalance(TokenBalance)
    }
  }, [liveRate]);
  return {
    TokenBalance,
    refetch,
  };
};

export default useGetLiveTokens;
