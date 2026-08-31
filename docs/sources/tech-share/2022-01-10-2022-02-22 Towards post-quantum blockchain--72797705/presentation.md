# 2022-02-22 Towards post-quantum blockchain - Presentation Text

- Message ID: reply-chain-summary-1641784141926
- Author: Tian Wen
- Posted: 2022-01-10T03:09:01.926Z
- Source files: 1

## SharePoint: 2022-towards_post_quantum_blockchain-Tian Wen.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/02-22-2022%20Towards%20post-quantum%20blockchain%20-%20Tian/2022-towards_post_quantum_blockchain-Tian%20Wen.pptx?d=w1044289dc5444daf97d7eaaa1a919175&csf=1&web=1&e=vPvgwj&xsdata=MDN8MDF8fGYwZTM0MzE3MTcxMTRhMGM4ZTM5YmY2ZTEwODg5ZWQxfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDF8MHw2Mzc4MTA5NjE2ODA5ODQ3MTJ8R29vZHxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT0%3D&sdata=SjVLeW9vQmRiTEE4MlZLRXppNGExcE1yWjE0T2JJaGk0U3pjQ2xuS1Z6MD0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\2022-towards_post_quantum_blockchain-Tian Wen.pdf

Towards Post-Quantum
Blockchain
TIAN WEN

-- 1 of 25 --

Background
1. Blockchain has been suggested for numerous applications
including Bitcoin, smart health, logistics due to its ability to provide
secure communications, data privacy, resilience and transparency
(Swan 2015).
2. Such characteristics are provided through public-key
cryptography (essential for authenticating transactions) and hash
functions (allow for generating digital signatures and for linking the
blocks of a blockchain).
3. Both are threatened by the evolution of quantum computers.
(Continued on next slide)

-- 2 of 25 --

Background (Cont.)
 Public-key algorithms can be broken in polynomial-time with Shor’s
algorithm (Shor 1997);
 Quantum computers make use of Grover’s algorithm (Grover 1996)
to accelerate the generation of hashes, which enables recreating
the entire blockchain;
 Furthermore, Grover's algorithm may be adapted to detect hash
collisions, which can be used to replace blocks of a blockchain
while preserving its integrity.

-- 3 of 25 --

Outline
➢ Essential concepts and security primitives
➢ The impact of quantum attacks
➢ Post-quantum initiatives
➢ Post-quantum public-key and digital signature schemes
➢ Performance of post-quantum cryptosystems
➢ Main proposals considering post-quantum schemes
➢ Challenges and paths

-- 4 of 25 --

Ⅰ. Essential concepts and security primitives
 Blockchain: a public ledger that stores data that are shared among
multiple entities that do not necessarily trust each other.
 Blockchain node: computational entity able to perform operations on
the blockchain.
Regular blockchain nodes: only interact with the blockchain;
Full nodes: have a copy of the blockchain and contribute to it by
validating transactions;
Block miner: carry out the validation, perform certain actions following
a consensus protocol.
 Blockchain oracles: entities that connect blockchains to external
systems.
A. Terminology and key concepts

-- 5 of 25 --

Ⅰ. Essential concepts and security primitives (Cont.)
1) Public-key cryptography
Secure information exchanges between parties by authenticating
transactions through digital signatures.
2) Hash functions
a. Generate digital signatures
b. Link blocks
c. Generate user addresses (Raikwar et al. 2019)
d. Shorten the size of public addresses (Wang et al. 2019)
B. Blockchain security primitives

-- 6 of 25 --

Ⅱ. From pre-quantum to post-quantum
blockchain
Bits-of-security level: the effort required by a classical computer
to perform a brute-force attack.
A. Blockchain public-key security
It is estimated that in the next 20 years quantum computer will be functional
enough to easily break current strong public-key cryptosystems. (Mosca, 2018)

-- 7 of 25 --

Ⅱ. From pre-quantum to post-quantum
blockchain (Cont.)
Grover’s algorithm can be used in two ways to attack a blockchain:
1) To search for hash collisions and then replace entire blockchain blocks.
2) Accelerate mining in blockchains(i.e., it is able to speed up the
generation of nonces), which would allow for recreating entire
blockchains fast, thus undermining their integrity.
B. Hash function security
Shor’s algorithm:
if a blockchain hash function is broken, someone with a powerful enough
quantum computer may use Shor's algorithm to forge digital signatures, to
impersonate blockchain users and to steal their digital assets.

-- 8 of 25 --

Ⅱ. From pre-quantum to post-quantum
blockchain (Cont.)
Post-quantum initiatives related to the most popular blockchains:
1) Bitcoin Post-Quantum: An experimental branch of Bitcoin's main
blockchain that uses a post-quantum digital signature scheme.
2) Ethereum 3.0: Plans to include quantum-resistant components like zk-
STARKs (Zero-Knowledge Scalable Transparent ARguments of
Knowledge).
3) Abelian: Suggest using lattice-based post-quantum cryptosystems to
prevent quantum attacks.
4) Corda: Experimenting with post-quantum algorithms like SPHINCS
C. Post-quantum blockchain initiatives

-- 9 of 25 --

Ⅱ. From pre-quantum to post-quantum
blockchain (Cont.)
1) Small key sizes
2) Small signature and hash length
3) Fast execution
4) Low computational complexity
5) Low energy consumption
D. Ideal characteristic of blockchain
post-quantum schemes

-- 10 of 25 --

Ⅲ. Post-quantum cryptosystems for
blockchain
1) Code-based cryptosystems (McEliece, BIKE, HQC, etc.)
• Based on the theory that supports error-correction codes
• Pros: provide fast encryption and decryption
• Cons: require to store and perform operations with large matrices that
act as public and private keys
2) Multivariate-based cryptosystems (Hidden Field Equations)
• Rely on the complexity of solving systems of multivariate equations
• Cons: low decryption speed (due to the “guess work”); large key size
and ciphertext
(Continued on next slide)
A. Public-key post-quantum cryptosystems

-- 11 of 25 --

Ⅲ. Post-quantum cryptosystems for
blockchain (Cont.)
3) Lattice-based cryptosystems (NTRU, New Hope, etc.)
• Rely on the presumed hardness of lattice problems
• Pros: computationally simple, can be executed fast and efficiently
• Cons: large keys and cipertext
4) Supersingular elliptic curve isogeny cryptosystems (SIKE)
• Based on an isogeny protocol for ordinary elliptic curves
5) Hybrid cryptosystems (New Hope and ECC-based X25519, SXY and X25519)
• Merge pre-quantum and post-quantum cryptosystems
• Cons: require significant computational resources and more energy
consumption.
A. Public-key post-quantum cryptosystems

-- 12 of 25 --

Ⅲ. Post-quantum cryptosystems for
blockchain (Cont.)
1) Code-based cryptosystems (Niederreiter, CFS, etc.)
• Pros: signatures are short in length and can be fast verified
• Cons: the use of large key sizes requires significant computational
resources
2) Multivariate-based cryptosystems (Rainbow, MQDSS, etc.)
• The public key is generated through a trapdoor function that acts as
private key. This usually derives into large public keys but small
signatures.
• Cons: key size needs to be further improved
(Continued on next slide)
B. Post-quantum signing algorithms

-- 13 of 25 --

Ⅲ. Post-quantum cryptosystems for
blockchain (Cont.)
3) Lattice-based cryptosystems (Bimodal Lattice Signatures B)
• Pros: Good performance
• Cons: Susceptible to cache attacks
4) Supersingular elliptic curve isogeny cryptosystems
• Many still suffer from poor performance
• Cons: key size issues need to be addressed
5) Hash-based signature schemes
• Depends on the security of the underlying hash function instead of
on the hardness of mathematical problem.
• Cons: performance
B. Post-quantum signing algorithms

-- 14 of 25 --

Ⅲ. Post-quantum cryptosystems for blockchain
(Cont.)

-- 15 of 25 --

Ⅳ. Performance comparison
A. Public-key encryption schemes
Performance
comparison of
post-quantum
encryption
algorithms for
blockchain
nodes (part 1).

-- 16 of 25 --

Ⅳ. Performance comparison (Cont.)
A. Public-key encryption schemes
Performance
comparison of
post-quantum
encryption
algorithms for
blockchain
nodes (part 2).

-- 17 of 25 --

Ⅳ. Performance
comparison (Cont.)
A. Public-key
encryption schemes
Comparison of the
average execution
times (in milliseconds)
of NIST call second
round public-key
encryption
schemes.

-- 18 of 25 --

Ⅳ. Performance comparison (Cont.)
B. Digital signature scheme performance
Performance
comparison of
post-quantum
digital signature
algorithms that
passed to the
second round of
the NIST call.

-- 19 of 25 --

Ⅳ. Performance
comparison (Cont.)
B. Digital signature
scheme performance
Comparison of the
average execution
times (in milliseconds)
of NIST call second
round digital
signature schemes.

-- 20 of 25 --

Ⅴ. Post-quantum blockchain proposals
❑ A framework aimed at sharing sensitive industrial data in
public distributed networks (Preece and Easton, 2018)
❑ Modified Ethereum with the multivariate-based cryptosystem
Rainbow (Shen et al. 2019)
❑ Improved Bitcoin with TESLA#, which makes use of BLAKE2
and SHA-3 (Semmouni et al. 2019)
❑ A blockchain-based transparent e-voting protocol that
makes use of Niederreiter’s code-based cryptosystem to
proof the system against quantum attacks (Gao et al. 2019)

-- 21 of 25 --

Ⅴ. Post-quantum blockchain proposals (Cont.)
Commercial blockchains
❑ DLTs like IOTA’s Tangle claim to be more resistant than Bitcoin to
quantum attacks that affect processes like nonce search
• Based on one-time hash-based signatures instead of on ECC
• Make use of ternary hardware that will implement a new hash
function called CURL-P, which is currently being audited
❑ Quantum-Resistant Ledger
• Replaces secp256k1 with XMSS

-- 22 of 25 --

Ⅵ. Main challenges and future research topics
1) Quantum computing fast evolution
2) Transition from pre-quantum to post-quantum blockchain
3) Large key and signature sizes
4) Slow key generation
5) Computational and energy efficiency
6) Standardization
7) Blockchain hardware unsuitability
8) Large ciphertext overheads
9) Quantum blockchain

-- 23 of 25 --

Reference
T. M. Fernández-Caramés, I. Froiz-Míguez, O. Blanco-Novoa, and P. Fraga-Lamas, ``Enabling
the Internet of mobile crowdsourcing health things: A mobile fog computing, blockchain
and IoT based continuous glucose monitoring system for diabetes mellitus research and
care,‘’ Sensors, vol. 19, no. 15, p. 3319, Jul. 2019.
W. S. Melo, A. Bessani, N. Neves, A. O. Santin, and L. F. R. C. Carmo, ``Using blockchains to
implement distributed measuring systems,'' IEEE Trans. Instrum. Meas., vol. 68, no. 5, pp.
15031514, May 2019.
F. Xiong, R. Xiao, W. Ren, R. Zheng, and J. Jiang, ``A key protection scheme based on secret
sharing for blockchain-based construction supply chain system,'' IEEE Access, vol. 7, pp.
126773126786, 2019.
T. M. Fernández-Caramés, O. Blanco-Novoa, I. Froiz-Míguez, and P. Fraga-Lamas, ``Towards
an autonomous industry 4.0 warehouse: A UAV and blockchain-based system for inventory
and traceability applications in big data-driven supply chain management,'' Sensors, vol. 19,
no. 10, p. 2394, May 2019.
S. Gao, D. Zheng, R. Guo, C. Jing, and C. Hu, ``An anti-quantum E-voting protocol in
blockchain with audit function,'' IEEE Access, vol. 7, pp. 115304115316, 2019.

-- 24 of 25 --

Reference
T. M. Fernandez-Carames and P. Fraga-Lamas, ``A review on the application of blockchain
to the next generation of cybersecure industry 4.0 smart factories,'' IEEE Access, vol. 7, pp.
4520145218, 2019.
P. Fraga-Lamas and T. M. Fernandez-Carames, ``A review on blockchain technologies for an
advanced and cyber-resilient automotive industry,‘’ IEEE Access, vol. 7, pp. 1757817598,
2019.
R. L. Rivest, A. Shamir, and L. Adleman, ``A method for obtaining digital signatures and
public-key cryptosystems,'' Commun. ACM, vol. 26, no. 1, pp. 9699, Jan. 1983.
N. Koblitz, ``Elliptic curve cryptosystems,'' Mathematics Comput., vol. 48, no. 177, pp. 203209,
Jan. 1987.
V. S. Miller, ``Use of elliptic curves in cryptography,'' in Proc. Adv. Cryptol., in Lecture Notes in
Computer Science, vol. 218, Aug. 1985, pp. 417426.

-- 25 of 25 --

