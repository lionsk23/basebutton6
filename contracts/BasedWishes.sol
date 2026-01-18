// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title BasedWishes
 * @dev A simple contract that counts global wishes and emits a random wish index.
 * "Spreading positive vibes on Base."
 */
contract BasedWishes {
    // Event that frontend listens to (or Frame uses to verify)
    event WishMade(address indexed user, uint256 wishIndex, uint256 globalCount);

    uint256 public totalWishes;

    // The core function: Click to get a Wish
    function makeWish() public {
        totalWishes++;
        
        // Pseudo-random number 0-19 (20 unique wishes)
        // Uses timestamp and msg.sender + counter for randomness
        uint256 wishIndex = uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender, totalWishes))) % 20;
        
        emit WishMade(msg.sender, wishIndex, totalWishes);
    }
}
