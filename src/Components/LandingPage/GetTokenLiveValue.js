// ** WEB3 Imports
import { useState, useEffect } from "react";
import { useContractRead } from "wagmi";
import { ethers } from "ethers";

const useGetTokenLiveValue = (usdcTokens,contractAddress,contractAbi,plan) => {
  const [TokenLiveValue, setTokenLiveValue] = useState(null);

  const {
    data: liveRate,
    isSuccess: isOneKgcTokenCompletedF,
    refetch,
  } = useContractRead({
    address: contractAddress,
    abi: contractAbi,
    functionName: plan==0 ? "getBnbAmountForTokenAmount":"getUsdtAmountForTokenAmount",
    args: [usdcTokens && ethers.utils.parseEther(`${usdcTokens || 0}`)],
    enabled:!!usdcTokens
  });
  useEffect(() => {
    if (liveRate) {

      setTokenLiveValue(ethers.utils.formatUnits(liveRate || 0, "ether"));
    }else if(!usdcTokens){
      setTokenLiveValue(0)
    }else {
      setTokenLiveValue(TokenLiveValue)
    }
  }, [liveRate]);
  return {
    TokenLiveValue,
    refetch,
  };
};

export default useGetTokenLiveValue;
