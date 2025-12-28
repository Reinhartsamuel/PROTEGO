// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test, console} from "forge-std/Test.sol";
import {PriceOracle} from "../src/PriceOracle.sol";


contract PriceTest is Test {
    PriceOracle public price;

    address public weth = 0x82aF49447D8a07e3bd95BD0d56f35241523fBab1;
    address public usdc = 0xaf88d065e77c8cC2239327C5EDb3A432268e5831;
    address aave = 0x794a61358D6845594F94dc1DB02A252b5b4814aD;
    address quoteFeedWbtc = 0x6ce185860a4963106506C203335A2910413708e9; // BTC/USD

    function setUp() public {
        vm.createSelectFork(
            "https://arb-mainnet.g.alchemy.com/v2/51MRDeFHeLtd5FrWrTMv0bsusLfs5n8r",
            415461043
        );
        price = new PriceOracle();
    }

    function test_getPrice() public view {
        uint256 price_ = price.getPrice(quoteFeedWbtc);
        console.log("price weth", price_);
    }
}
