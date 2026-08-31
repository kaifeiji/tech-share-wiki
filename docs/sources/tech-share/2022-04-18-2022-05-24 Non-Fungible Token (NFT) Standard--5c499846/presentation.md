# 2022-05-24 Non-Fungible Token (NFT) Standard - Presentation Text

- Message ID: reply-chain-summary-1650246913589
- Author: Yixin Huo
- Posted: 2022-04-18T01:55:13.589Z
- Source files: 1

## SharePoint: 05-24-2022_NFT_EIP-721_Yixin.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/05-24-2022%20NFT%20EIP-721%20-%20Yixin/05-24-2022_NFT_EIP-721_Yixin.pptx?d=w884c61693e1d40a2befc805be09d0ab7&csf=1&web=1&e=dorCne
- Local source: data\teams\files\05-24-2022_NFT_EIP-721_Yixin.pdf

NFT EIP-721
Yixin Huo

-- 1 of 34 --

NFT
• Non-Fungible Token
• Created by blockchain technology
• Unique - It cannot be forged or otherwise manipulated
非同质化代币 唯一的 真实的 不可替代性

-- 2 of 34 --

-- 3 of 34 --

Questions when we talk about NFT
What’s the connection between NFTs and blockchain?
Consortium blockchain will also have NFT？
Is it possible to paly NFT without cryptocurrency?
What I really own when I own an NFT?
Why the NFT Are Shaking Up the Art World?
如何确定购买的 NFT 是真的 NFT，如何判断 NFT 靠不靠谱？

-- 4 of 34 --

Standard

-- 5 of 34 --

Eth
• EIP Ethereum Improvement Proposals
- EIP20, EIP721
• ERC Ethereum Request For Comment
- A Category for EIP (ERC20, ERC721)
ERC
EIP

-- 6 of 34 --

Non-Fungible Token Standard
EIP-721

-- 7 of 34 --

EIP-721 Overview mind map link
• Abstract & Motivation
• Specification
• Describe the syntax and semantics of
any new feature.
• Rationale
• What motivated the design and why
particular design decisions were made.

-- 8 of 34 --

EIP-721 Abstract
The following standard allows for the implementation of a standard API for NFTs within smart contracts. This
standard provides basic functionality to track and transfer NFTs.
NFTs can represent ownership over digital or physical assets.
• Physical property — houses, unique artwork
• Virtual collectables — unique pictures of kittens, collectable cards
• “Negative value” assets — loans, burdens and other responsibilities

-- 9 of 34 --

1.
NFT based on blockchain smart contract.

-- 10 of 34 --

EIP-721 Specification
NFT Smart Contracts
• The contract must implement the ERC721 and ERC165 interfaces
• OPTIONAL： Metadata Extensions
• OPTIONAL： Enumeration Extensions

-- 11 of 34 --

EIP-721 Specification
The contract must implement the ERC721 and ERC165 interfaces
Transfer Event
Approval Event
ApprovalForAll Event
balanceOf()
Count all NFTs assigned to an owner
ownerOf()
Find the owner of an NFT
transferFrom()
Transfers the ownership of an NFT
from one address to another
address
approve()
setApprovalForAll()
getApproved()
isApprovedForAll()
Smart Contract

-- 12 of 34 --

EIP-721 Specification
The contract must implement the ERC721 and ERC165 interfaces
ownerOf()
balanceOf()
xc8uh...a8jn
2
...	...
Contract
Bug NFT

-- 13 of 34 --

EIP-721 Specification
The contract must implement the ERC721 and ERC165 interfaces
transferFrom()
from xc8uh...a8jn
to g7fyh...5rd3
tokenId bug-green
xc8uh...a8jn
g7fyh...5rd3
...	...
Contract
Bug NFT
ownerOf()

-- 14 of 34 --

2.
NFT contract required capability is get NFT
info and transfer NFT.

-- 15 of 34 --

EIP-721 Specification
OPTIONAL： Metadata Extensions
name()
symbol()
tokenURI()
...	...
Contract
Bug NFT
g7fyh...5rd3
• a.com/green-bug.jpg
• Ipfs://c66e6FD44d4A
• Baseb4:image:as4rs...
• JSON String
? bug-green
tokenURI()

-- 16 of 34 --

3.
NFT metadata is optional

-- 17 of 34 --

EIP-721 Specification
OPTIONAL： Enumeration Extensions
totalSupply()
tokenByIndex()
tokenOfOwnerByIndex()
...	...
Contract
Bug NFT
g7fyh...5rd3
600 bugs in this Contract
???
totalSupply()

-- 18 of 34 --

EIP-721 Specification
...	...
Contract
Bug NFT
Owner URI ID
1 xc8uh...a8jn Ipfs://c66e6FD44d4A bug-orange
2 00 Ipfs://c66e6FD44d4A bug-blue
3 g7fyh...5rd3 Ipfs://c66e6FD44d4A bug-green
4 00 Ipfs://c66e6FD44d4A bug-purple
5 00 Ipfs://c66e6FD44d4A bug-brown
... ... ... ...
600 xxx xxx bug-rainbow

-- 19 of 34 --

EIP-721 Rationale
• “NFT” Word Choice
• NFT Identifiers
• Transfer Mechanism
• ERC-165 Interface
• Gas and Complexity
• Privacy
• Metadata Choices

-- 20 of 34 --

NFT Identifiers
bug-green
Owner URI ID Real ID in contract
1 xc8uh...a8jn Ipfs://c66e6FD44d4A bug-orange 1876
2 00 Ipfs://c66e6FD44d4A bug-blue 1877
3 g7fyh...5rd3 Ipfs://c66e6FD44d4A bug-green 1878
Every NFT is identified by a unique uint256 ID inside the ERC-721 smart contract.
• A pretty big number
• A number Simply increment by one for each new NFT
• Convert UUIDs and sha3 hashes to uint256

-- 21 of 34 --

4.
NFT is an ID in Contract

-- 22 of 34 --

Back to questions

-- 23 of 34 --

What’s the connection between NFTs and blockchain?
Consortium blockchain will also have NFT？

-- 24 of 34 --

Is it possible to paly NFT without cryptocurrency?
transferFrom()
from xc8uh...a8jn
to g7fyh...5rd3
tokenId bug-green

-- 25 of 34 --

What I really own when I own an NFT?
Owner URI ID
3 g7fyh...5rd3 Ipfs://c66e6FD44d4A 1878
address ? tokenURI + ID
+

-- 26 of 34 --

What I really own when I own an NFT?
“您承认您购买该拍品意味着您对 NFT 本身拥有全部所有权，包括存储、出售和转让此NFT 的权利。
除了使用、复制和展示的权利之外，您购买的拍品不提供任何明示或暗示的权利（包括但不限于任何
版权或其他知识产权）作为 NFT 背后的数字资产用于您个人、非商业用途的数字资产，或与 NFT 的
拟议销售或转让以及本销售条件中明确包含的任何其他权利相关的数字资产。”（佳士得
ECOMMERCE CONDITIONS OF SALE - NEWYORK）
• 可以存储、销售、或者将此NFT转送给别人；
• 可以在非商用的目的下使用、复制、或者呈现这个NFT背后的数字资产；
• 不拥有这件数字资产的知识产权；

-- 27 of 34 --

Why the NFT Are Shaking Up the Art World?
Discussion for EIP-2981: NFT Royalty Standard #2907

-- 28 of 34 --

• NFT blockchain and platform
• Check functions in the contract
How to identify NFT

-- 29 of 34 --

NFT blockchain and platform
Cryptopunks vs 幻核：
• Ethereum Public Chain
• 腾讯区块链 + 至信链 联盟链
Platform：
Opensea Lazy minting, with no gas to create you NFT
Be careful of scam websites and emails.

-- 30 of 34 --

Check functions in the contract
• Which standard are used
• tokenURI
• Cryptopunks VS Words of Encouragemint
• totalSupply
• Check unsafe function

-- 31 of 34 --

EIP-1523：Standard for Insurance Policies as ERC-721 Non Fungible Tokens
EIP-1948: Non-fungible Data Token
ERC-2981: NFT Royalty Standard
More

-- 32 of 34 --

https://eips.ethereum.org/EIPS/eip-721#specification
https://github.com/ethereum/EIPs/issues
Referance

-- 33 of 34 --

-- 34 of 34 --

