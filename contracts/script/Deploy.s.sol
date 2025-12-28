// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {Script} from "forge-std/Script.sol";
import {console} from "forge-std/console.sol";
import {ShieldVault} from "../src/ShieldVault.sol";

/**
 * @title DeployMockUSDC
 * @dev Deployment script for MockUSDC token contract
 * This should be deployed before the main AutoVaults contracts
 */
contract DeployShieldVault is Script {
    ShieldVault public shieldVault;

    // Configuration
    uint256 public constant INITIAL_SUPPLY = 10_000_000; // 10 million tokens
    address public wbtcOracle = 0x6ce185860a4963106506C203335A2910413708e9;

    function run() external {
        // Get deployer private key
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        console.log("Starting deployment of shieldVault...");
        console.log("Deployer:", vm.addr(deployerPrivateKey));
        // console.log("Initial supply:", INITIAL_SUPPLY, "mUSDC");

        // Deploy ShieldVault
        shieldVault = new ShieldVault(wbtcOracle);

        console.log("ShieldVault deployed at:", address(shieldVault));

        vm.stopBroadcast();
    }
}
