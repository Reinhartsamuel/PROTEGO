// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

interface IAggregatorV3 {
    function decimals() external view returns (uint8);

    function description() external view returns (string memory);

    function version() external view returns (uint256);

    function getRoundData(uint80 _roundId)
        external
        view
        returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound);

    function latestRoundData()
        external
        view
        returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound);
}

contract PriceOracle {
    address quoteFeedFallback = 0xc5a90A6d7e4Af242dA238FFe279e9f2BA0c64B2e; // BTC/USD
    address baseFeedFallback = 0x50834F3163758fcC1Df9973b6e91f0F0F0434aD3; // USDC/USD

    function getPrice(address quouteFeedAddress) public view returns (uint256) {
      if (quouteFeedAddress == address(0)) {
          quouteFeedAddress = quoteFeedFallback;
      }
      (, int256 quoteFeed,,,) = IAggregatorV3(quouteFeedAddress).latestRoundData();
      (, int256 baseFeed,,, ) = IAggregatorV3(baseFeedFallback).latestRoundData();


    // formula harga BTC dalam USDC = quoteFeed * e6 / baseFeed
      return uint256(quoteFeed) * 1e6/ uint256(baseFeed); // 1 BTC = z * 10^18 USDC (1e18)
    }
}
