// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test, console} from "forge-std/Test.sol";
import {ShieldVault} from "../src/ShieldVault.sol";

contract MockOracle {
    uint256 public price;
    
    constructor(uint256 _price) {
        price = _price;
    }
    
    function getPrice() external view returns (uint256) {
        return price;
    }
    
    function setPrice(uint256 _price) external {
        price = _price;
    }
}

contract ShieldVaultTest is Test {
    ShieldVault public vault;
    MockOracle public oracle;
    
    address public alice = makeAddr("alice");
    address public bob = makeAddr("bob");
    
    uint256 public constant ETH_SPOT_PRICE = 2000 * 10**8; // $2000 with 8 decimals
    uint256 public constant ONE_ETH = 1 ether;
    
    function setUp() public {
        oracle = new MockOracle(ETH_SPOT_PRICE);
        vault = new ShieldVault(address(oracle));
        
        // Fund test accounts
        vm.deal(alice, 10 ether);
        vm.deal(bob, 10 ether);
    }
    
    function test_deployment() public view {
        assertEq(address(vault.oracle()), address(oracle));
        assertEq(vault.nextPositionId(), 0);
    }
    
    // Helper to replicate the contract's premium calculation logic for testing
    function _calculatePremium(
        uint256 depositEth,
        uint256 strike,
        uint256 spot,
        uint256 expiry
    ) internal view returns (uint256) {
        // % distance to strike (e.g. 10%, 20%)
        uint256 distanceBps = ((spot - strike) * 10_000) / spot;
        
        // time factor (per week)
        uint256 duration = expiry - block.timestamp;
        uint256 weeksCount = duration / 1 weeks + 1;
        
        // base premium: 1% per 10% protection per week
        uint256 premiumBps = (distanceBps / 1_000) * 100 * weeksCount;
        
        return (depositEth * premiumBps) / 10_000;
    }
    
    function test_createPosition_success() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = 1600 * 10**8; // $1600 (20% below $2000)
        uint256 expiry = block.timestamp + 30 days;
        uint256 deposit = 1 ether;
        
        // Expect PositionCreated event
        vm.expectEmit(true, true, true, true);
        emit ShieldVault.PositionCreated(
            0, // positionId
            alice,
            deposit - _calculatePremium(deposit, strikePrice, ETH_SPOT_PRICE, expiry),
            strikePrice,
            expiry,
            _calculatePremium(deposit, strikePrice, ETH_SPOT_PRICE, expiry)
        );
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        // Check position was created
        assertEq(positionId, 0);
        assertEq(vault.nextPositionId(), 1);
        
        // Get position details
        ShieldVault.Position memory pos = vault.getPosition(positionId);
        address owner = pos.owner;
        uint256 depositEth = pos.depositEth;
        uint256 posStrike = pos.strikePrice;
        uint256 posExpiry = pos.expiry;
        uint256 premium = pos.premiumPaid;
        bool settled = pos.settled;
        
        assertEq(owner, alice);
        assertEq(posStrike, strikePrice);
        assertEq(posExpiry, expiry);
        assertEq(settled, false);
        
        // Deposit after premium should be less than original deposit
        assertLt(depositEth, deposit);
        assertGt(premium, 0);
        assertEq(depositEth + premium, deposit);
        
        vm.stopPrank();
    }
    
    function test_createPosition_emitsEvent() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = 1600 * 10**8; // $1600 (20% below $2000)
        uint256 expiry = block.timestamp + 30 days;
        uint256 deposit = 1 ether;
        
        // Calculate expected premium using the same logic as contract
        uint256 expectedPremium = _calculatePremium(deposit, strikePrice, ETH_SPOT_PRICE, expiry);
        uint256 expectedDepositAfterPremium = deposit - expectedPremium;
        
        // Expect PositionCreated event with correct parameters
        vm.expectEmit(true, true, true, true);
        emit ShieldVault.PositionCreated(
            0, // positionId (nextPositionId starts at 0)
            alice,
            expectedDepositAfterPremium,
            strikePrice,
            expiry,
            expectedPremium
        );
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        assertEq(positionId, 0);
        
        vm.stopPrank();
    }
    
    function test_createPosition_noEthSent() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        
        vm.expectRevert("no ETH sent");
        vault.createPosition{value: 0}(strikePrice, expiry);
        
        vm.stopPrank();
    }
    
    function test_createPosition_expiryInPast() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = 1; // Very old timestamp (in the past)
        
        vm.expectRevert("expiry in past");
        vault.createPosition{value: 1 ether}(strikePrice, expiry);
        
        vm.stopPrank();
    }
    
    function test_createPosition_strikeAboveSpot() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = 2200 * 10**8; // $2200 (above $2000 spot)
        uint256 expiry = block.timestamp + 30 days;
        
        vm.expectRevert("strike >= spot");
        vault.createPosition{value: 1 ether}(strikePrice, expiry);
        
        vm.stopPrank();
    }
    
    function test_createPosition_strikeEqualSpot() public {
        vm.startPrank(alice);
        
        uint256 strikePrice = ETH_SPOT_PRICE; // Equal to spot
        uint256 expiry = block.timestamp + 30 days;
        
        vm.expectRevert("strike >= spot");
        vault.createPosition{value: 1 ether}(strikePrice, expiry);
        
        vm.stopPrank();
    }
    
    function test_createPosition_depositTooSmall() public {
        vm.startPrank(alice);
        
        // Use very low strike price and long duration to maximize premium
        uint256 strikePrice = 1 * 10**8; // $1 (very low compared to $2000 spot)
        uint256 expiry = block.timestamp + 12 weeks; // Long duration for high premium
        
        // Small deposit that won't cover the high premium
        uint256 smallDeposit = 1 wei;
        
        vm.expectRevert("deposit too small");
        vault.createPosition{value: smallDeposit}(strikePrice, expiry);
        
        vm.stopPrank();
    }
    
    function test_calculatePremium_logic() public {
        // Create a position and check premium calculation makes sense
        vm.startPrank(alice);
        
        uint256 strikePrice = 1600 * 10**8; // 20% below spot
        uint256 expiry = block.timestamp + 30 days; // ~4.28 weeks
        uint256 deposit = 1 ether;
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        ShieldVault.Position memory pos = vault.getPosition(positionId);
        uint256 premium = pos.premiumPaid;
        
        // Premium should be reasonable: 20% protection for ~4 weeks
        // According to contract logic: (20% / 10%) * 1% * 4.28 ≈ 8.56%
        // Let's check it's within reasonable bounds
        uint256 premiumBps = (premium * 10_000) / deposit;
        console.log("Premium (bps):", premiumBps);
        
        // Premium should be between 1% and 20% of deposit
        assertGt(premiumBps, 100); // > 1%
        assertLt(premiumBps, 2000); // < 20%
        
        vm.stopPrank();
    }
    
    function test_settlePosition_noPayout_priceAboveStrike() public {
        vm.startPrank(alice);
        
        // Create position
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        uint256 deposit = 1 ether;
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        ShieldVault.Position memory pos = vault.getPosition(positionId);
        uint256 depositEth = pos.depositEth;
        
        // Fast forward past expiry
        vm.warp(expiry + 1 days);
        
        // Price stays above strike ($2100 > $1600)
        oracle.setPrice(2100 * 10**8);
        
        // Check Alice's balance before settlement
        uint256 aliceBalanceBefore = alice.balance;
        
        // Settle position
        vault.settlePosition(positionId);
        
        // Check Alice's balance increased by depositEth (no payout)
        uint256 aliceBalanceAfter = alice.balance;
        assertEq(aliceBalanceAfter - aliceBalanceBefore, depositEth);
        
        // Position should be marked as settled
        ShieldVault.Position memory pos2 = vault.getPosition(positionId);
        bool settled = pos2.settled;
        assertEq(settled, true);
        
        vm.stopPrank();
    }
    
    function test_settlePosition_withPayout_priceBelowStrike() public {
        vm.startPrank(alice);
        
        // Create position
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        uint256 deposit = 1 ether;
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        ShieldVault.Position memory pos = vault.getPosition(positionId);
        uint256 depositEth = pos.depositEth;
        
        // Fast forward past expiry
        vm.warp(expiry + 1 days);
        
        // Price drops below strike ($1400 < $1600)
        oracle.setPrice(1400 * 10**8);
        
        // Check Alice's balance before settlement
        uint256 aliceBalanceBefore = alice.balance;
        
        // Settle position
        vault.settlePosition(positionId);
        
        // Check Alice received some ETH back
        uint256 aliceBalanceAfter = alice.balance;
        
        // With price at $1400 and strike at $1600:
        // priceDiff = $200 (12.5% of $1600)
        // payout should be ~12.5% of depositEth
        uint256 expectedPayout = (depositEth * 200 * 10**8) / (1600 * 10**8);
        uint256 tolerance = (depositEth * 10**8) / (1600 * 10**8); // Small tolerance for rounding
        
        uint256 actualReceived = aliceBalanceAfter - aliceBalanceBefore;
        uint256 expectedReceived = depositEth - expectedPayout;
        
        // Check within tolerance
        assertGe(actualReceived, expectedReceived - tolerance);
        assertLe(actualReceived, expectedReceived + tolerance);
        
        vm.stopPrank();
    }
    
    function test_settlePosition_extremePriceDrop_maxPayout() public {
        vm.startPrank(alice);
        
        // Create position with moderate strike
        uint256 strikePrice = 1600 * 10**8; // $1600 (20% below $2000 spot)
        uint256 expiry = block.timestamp + 30 days;
        uint256 deposit = 1 ether;
        
        uint256 positionId = vault.createPosition{value: deposit}(strikePrice, expiry);
        
        // Fast forward past expiry
        vm.warp(expiry + 1 days);
        
        // Extreme price drop: $0 (way below $1600 strike)
        // This should trigger max payout cap
        oracle.setPrice(0); // $0
        
        // Check Alice's balance before settlement
        uint256 aliceBalanceBefore = alice.balance;
        
        // Settle position
        vault.settlePosition(positionId);
        
        // Check Alice's balance after settlement
        uint256 aliceBalanceAfter = alice.balance;
        
        // With extreme price drop, payout should be capped at depositEth
        // So Alice should receive 0 ETH back (all deposited ETH goes to payout)
        // Actually wait: payoutEth = depositEth when price drops to 0 or very low
        // ethReturned = depositEth - payoutEth = 0
        // So Alice should receive 0
        assertEq(aliceBalanceAfter - aliceBalanceBefore, 0);
        
        // Verify position is settled
        ShieldVault.Position memory pos2 = vault.getPosition(positionId);
        assertEq(pos2.settled, true);
        
        vm.stopPrank();
    }
    
    function test_settlePosition_notExpired() public {
        vm.startPrank(alice);
        
        // Create position
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        
        uint256 positionId = vault.createPosition{value: 1 ether}(strikePrice, expiry);
        
        // Try to settle before expiry
        vm.expectRevert("not expired");
        vault.settlePosition(positionId);
        
        vm.stopPrank();
    }
    
    function test_settlePosition_alreadySettled() public {
        vm.startPrank(alice);
        
        // Create position
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        
        uint256 positionId = vault.createPosition{value: 1 ether}(strikePrice, expiry);
        
        // Fast forward and settle
        vm.warp(expiry + 1 days);
        vault.settlePosition(positionId);
        
        // Try to settle again
        vm.expectRevert("already settled");
        vault.settlePosition(positionId);
        
        vm.stopPrank();
    }
    
    function test_settlePosition_notOwnerCanSettle() public {
        // Alice creates position
        vm.startPrank(alice);
        uint256 strikePrice = 1600 * 10**8;
        uint256 expiry = block.timestamp + 30 days;
        uint256 positionId = vault.createPosition{value: 1 ether}(strikePrice, expiry);
        vm.stopPrank();
        
        // Fast forward
        vm.warp(expiry + 1 days);
        
        // Bob (not owner) can still settle the position
        // This is intentional - anyone can settle expired positions
        vm.startPrank(bob);
        vault.settlePosition(positionId);
        
        // Check position is settled
        ShieldVault.Position memory pos = vault.getPosition(positionId);
        bool settled = pos.settled;
        assertEq(settled, true);
        
        vm.stopPrank();
    }
    
    function test_multiplePositions() public {
        vm.startPrank(alice);
        
        // Create first position
        uint256 strike1 = 1600 * 10**8;
        uint256 expiry1 = block.timestamp + 7 days;
        uint256 positionId1 = vault.createPosition{value: 1 ether}(strike1, expiry1);
        assertEq(positionId1, 0);
        
        // Create second position
        uint256 strike2 = 1800 * 10**8;
        uint256 expiry2 = block.timestamp + 14 days;
        uint256 positionId2 = vault.createPosition{value: 2 ether}(strike2, expiry2);
        assertEq(positionId2, 1);
        
        // Check nextPositionId updated
        assertEq(vault.nextPositionId(), 2);
        
        // Check positions are independent
        ShieldVault.Position memory pos1 = vault.getPosition(positionId1);
        address owner1 = pos1.owner;
        ShieldVault.Position memory pos2 = vault.getPosition(positionId2);
        address owner2 = pos2.owner;
        assertEq(owner1, alice);
        assertEq(owner2, alice);
        
        vm.stopPrank();
    }
    
    function test_receive_ether() public {
        uint256 balanceBefore = address(vault).balance;
        
        // Send ETH directly to vault
        vm.deal(alice, 5 ether);
        vm.startPrank(alice);
        (bool success, ) = address(vault).call{value: 2 ether}("");
        assertTrue(success);
        vm.stopPrank();
        
        uint256 balanceAfter = address(vault).balance;
        assertEq(balanceAfter - balanceBefore, 2 ether);
    }
}