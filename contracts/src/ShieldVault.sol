// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DownsideShieldVault
 * @notice One-click downside protection for ETH holders.
 *         Users create time-bounded protection positions with capped downside.
 *         This is NOT an ERC4626 vault.
 */

interface IPriceOracle {
    /// @notice Returns ETH price in USD with 8 decimals
    function getPrice() external view returns (uint256);
}

contract ShieldVault {
    /*//////////////////////////////////////////////////////////////
                                STRUCTS
    //////////////////////////////////////////////////////////////*/

    struct Position {
        address owner;
        uint256 depositEth;     // ETH locked (after premium)
        uint256 strikePrice;    // USD price floor (8 decimals)
        uint256 expiry;         // timestamp
        uint256 premiumPaid;    // ETH paid as premium
        bool settled;
    }

    /*//////////////////////////////////////////////////////////////
                                STORAGE
    //////////////////////////////////////////////////////////////*/

    IPriceOracle public immutable oracle;

    uint256 public nextPositionId;
    mapping(uint256 => Position) public positions;

    /*//////////////////////////////////////////////////////////////
                                EVENTS
    //////////////////////////////////////////////////////////////*/

    event PositionCreated(
        uint256 indexed positionId,
        address indexed owner,
        uint256 depositEth,
        uint256 strikePrice,
        uint256 expiry,
        uint256 premiumPaid
    );

    event PositionSettled(
        uint256 indexed positionId,
        uint256 ethReturned,
        uint256 payoutEth
    );

    /*//////////////////////////////////////////////////////////////
                              CONSTRUCTOR
    //////////////////////////////////////////////////////////////*/

    constructor(address _oracle) {
        require(_oracle != address(0), "invalid oracle");
        oracle = IPriceOracle(_oracle);
    }

    /*//////////////////////////////////////////////////////////////
                         USER-FACING FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Create a downside protection position
     * @param strikePrice USD price floor (8 decimals)
     * @param expiry Unix timestamp
     */
    function createPosition(
        uint256 strikePrice,
        uint256 expiry
    ) external payable returns (uint256 positionId) {
        require(msg.value > 0, "no ETH sent");
        require(expiry > block.timestamp, "expiry in past");

        uint256 spotPrice = oracle.getPrice();
        require(strikePrice < spotPrice, "strike >= spot");

        uint256 premium = _calculatePremium(
            msg.value,
            strikePrice,
            spotPrice,
            expiry
        );

        require(msg.value > premium, "deposit too small");

        uint256 depositAfterPremium = msg.value - premium;

        positionId = nextPositionId++;

        positions[positionId] = Position({
            owner: msg.sender,
            depositEth: depositAfterPremium,
            strikePrice: strikePrice,
            expiry: expiry,
            premiumPaid: premium,
            settled: false
        });

        emit PositionCreated(
            positionId,
            msg.sender,
            depositAfterPremium,
            strikePrice,
            expiry,
            premium
        );
    }

    /**
     * @notice Settle an expired position and release funds
     */
    function settlePosition(uint256 positionId) external {
        Position storage pos = positions[positionId];

        require(!pos.settled, "already settled");
        require(block.timestamp >= pos.expiry, "not expired");

        pos.settled = true;

        uint256 spotPrice = oracle.getPrice();

        uint256 payoutEth = 0;

        if (spotPrice < pos.strikePrice) {
            uint256 priceDiffUsd = pos.strikePrice - spotPrice;

            // payout = depositEth * priceDiff / strike
            payoutEth =
                (pos.depositEth * priceDiffUsd) /
                pos.strikePrice;

            if (payoutEth > pos.depositEth) {
                payoutEth = pos.depositEth;
            }
        }

        uint256 ethReturned = pos.depositEth - payoutEth;

        (bool ok, ) = pos.owner.call{value: ethReturned}("");
        require(ok, "ETH transfer failed");

        emit PositionSettled(positionId, ethReturned, payoutEth);
    }

    /*//////////////////////////////////////////////////////////////
                         INTERNAL PRICING LOGIC
    //////////////////////////////////////////////////////////////*/

    /**
     * @dev Simple heuristic premium model.
     */
    function _calculatePremium(
        uint256 depositEth,
        uint256 strike,
        uint256 spot,

        uint256 expiry
    ) internal view returns (uint256) {
        // % distance to strike (e.g. 10%, 20%)
        uint256 distanceBps =
            ((spot - strike) * 10_000) / spot;

        // time factor (per week)
        uint256 duration = expiry - block.timestamp;
        uint256 weeksCount = duration / 1 weeks + 1;

        // base premium: 1% per 10% protection per week
        uint256 premiumBps =
            (distanceBps / 1_000) * 100 * weeksCount;

        return (depositEth * premiumBps) / 10_000;
    }

    /*//////////////////////////////////////////////////////////////
                            VIEW HELPERS
    //////////////////////////////////////////////////////////////*/

    function getPosition(uint256 positionId)
        external
        view
        returns (Position memory)
    {
        return positions[positionId];
    }

    /*//////////////////////////////////////////////////////////////
                           RECEIVE / FALLBACK
    //////////////////////////////////////////////////////////////*/

    receive() external payable {}
}
