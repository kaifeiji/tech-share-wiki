# 2023-03-21 Secret agent 101 - Cipher and decipher - Presentation Text

- Message ID: reply-chain-summary-1677590902582
- Author: Dan Jiang
- Posted: 2023-02-28T13:28:22.582Z
- Source files: 1

## SharePoint: 20230321_Cipher and Decipher_Dan Jiang.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/03-21-2023%20Cipher%20and%20Decipher%20-%20Dan%20Jiang/20230321_Cipher%20and%20Decipher_Dan%20Jiang.pptx?d=wd0e2c437d3bd44f585554eeecb9315ab&csf=1&web=1&e=OMWvGZ&xsdata=MDV8MDF8fGFiZDNhMTdmZTZkZTRhNDBlNzI4MDhkYjI5YjVhNGE1fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgxNDk2MzIzMzEyMTI1ODR8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxNVFkzT1RNMk5qUXpNVFkwT0RzeE5qYzNOVGt3T1RBeU5UZ3lPekU1T2pFMlkyTTRaREl5TjJRM016UTBOVGM1TVRJMVlqWXhNVGRpWkdFeFlqWmxRSFJvY21WaFpDNXphM2x3WlE9PXxkNmM1YjU1MzYyZTk0OTNjZTcyODA4ZGIyOWI1YTRhNXw3YTEwMDMxNWEwZTI0OWUzYmYyMGY4YWVlOGQxZjBmZg%3D%3D&sdata=VEdIK0NzV0FIVWQrV0RITi90TUxqeWtlSkJBbkRvbXo2UHhaR1NUdUhtST0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20230321_Cipher and Decipher_Dan Jiang.pdf

Cipher and
Decipher
Secret Agent 101

-- 1 of 32 --

The Evolution
Medieval
Early Modern
Classic ciphers
Ancient ~ 20th century
Enigma machine
20th century ~ 1949
Exchange keys
1949 ~ 1976

-- 2 of 32 --

21st
Recent
Future
RSA
After 1976
To be continued…
Quantum
1981 ~ ???

-- 3 of 32 --

Before we start
• make a substitution by word/logical chunk —it is
the coding (e.g. translate in another language）
• make a substitution by character — this is encryption (e.g.
replace with the next letter in the alphabet).
• concealing one's own existence — this is
called steganography (e.g. invisible ink)
Code Encrypt Steganography

-- 4 of 32 --

Ancient
Cryptography
(2000 BC – 800 AD)

-- 5 of 32 --

Substitution cipher
The Caesar cipher involves shifting each
letter of the alphabet by a fixed amount.
Basic ciphers
Transposition cipher
These ciphers rearrange the order of letters
in a message to make it harder to read.
Frequency analysis
The method check the frequency of the
words and compare them to complete text
from different periods.

-- 6 of 32 --

Transposition cipher
These ciphers rearrange the order of
letters in a message to make it harder to
read.
• Complexity is related to the length
• A form of the anagram
this is my first encrypted message
TIIMFRTNRPEMSAEHSSYISECYTDESG

-- 7 of 32 --

Substitution cipher
These ciphers pair the characters and replace each
other with the same position.
• Mono-alphabetic (symmetric key algorithm)
• The Caesar cipher – shifting letters
• The algorithm is easy, the “key” is the key
this is my first encrypted message
WKLV LV PB ILUVW HQFUBSWHG PHVVDJH
Position 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
Plain text a b c d e f g h i j k l m n o p q r s t u v w x y z
Ciphered D E F G H I J K L M N O P Q R S T U V W X Y Z A B C

-- 8 of 32 --

Substitution cipher
These ciphers pair the characters and replace each
other with the same position.
• Mono-alphabetic (symmetric key algorithm)
• The Caesar cipher – shifting letters
• The algorithm is easy, the “key” is the key
this is my first encrypted message
HERG RG XP CRFGH SYLFPBHSI XSGGJAS
Position 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
Plain text a b c d e f g h i j k l m n o p q r s t u v w x y z
Ciphered J U L I S C A E R T V W X Y Z B D F G H K M N O P Q
JULIUS CAESAR

-- 9 of 32 --

Is it the end?
Al-Kindi
He is considered one of the fathers of cryptography and a famous
scientist who worked on cryptanalysis and, more specifically,
on frequency analysis.

-- 10 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Title A B C D E F G H I J K L M
Freq. 0.082 0.015 0.028 0.043 0.13 0.022 0.02 0.061 0.07 0.0015 0.0077 0.04 0.024
Title N O P Q R S T U V W X Y Z
Freq. 0.067 0.075 0.019 0.00095 0.06 0.063 0.091 0.028 0.0098 0.024 0.0015 0.02 0.00074
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.

-- 11 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.
Title R G B V A F U N E P H Q S
Freq. 14.02 12.88 8.71 6.82 6.44 6.44 6.06 5.68 5.3 4.55 3.79 2.65 2.65
Plain e t a o i n s h r d i c u
13 9.1 8.2 7.5 7 6.7 6.3 6.1 6 4.3 4 2.8 2.8
Title Y O L T I J C K Z D X -
Freq. 2.27 2.27 1.89 1.52 1.52 1.52 1.14 0.76 0.38 0.38 0.38 - -1
Plain w m f y g p b v k j x q z
2.4 2.4 2.2 2 2 1.9 1.5 0.98 0.77 0.15 0.15 0.1 0.07
.a... .a. .e ...e ta .e....e. t... te.t
..t.a.t ...... t.e e.....t.a. .e.? .a.e.e.,
ta .e e.....e.t, t.e te.t .ee.. ta .e
.a.. e.a... ta te.. ta .. ..e...e
...t....t.a. a. t.e ......te... .. .t .. .at
t.e ...e, at.e. ......te...t... ... .e ..e.
.... .. t.e ....t .ette. ..e..e... a. t.e
..... .a..t.a. a. .a.e.. ... .a..a...t..

-- 12 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.
Title R G B V A F U N E P H Q S
Freq. 14.02 12.88 8.71 6.82 6.44 6.44 6.06 5.68 5.3 4.55 3.79 2.65 2.65
Plain e t o a i n s h r d i c u
13 9.1 7.5 8.2 7 6.7 6.3 6.1 6 4.3 4 2.8 2.8
Title Y O L T I J C K Z D X -
Freq. 2.27 2.27 1.89 1.52 1.52 1.52 1.14 0.76 0.38 0.38 0.38 - -1
Plain w m f y g p b v k j x q z
2.4 2.4 2.2 2 2 1.9 1.5 0.98 0.77 0.15 0.15 0.1 0.07
.o... .o. .e ...e to .e....e. t... te.t
..t.o.t ...... t.e e.....t.o. .e.? .o.e.e.,
to .e e.....e.t, t.e te.t .ee.. to .e
.o.. e.o... to te.. to .. ..e...e
...t....t.o. o. t.e ......te... .. .t .. .ot
t.e ...e, ot.e. ......te...t... ... .e ..e.
.... .. t.e ....t .ette. ..e..e... o. t.e
..... .o..t.o. o. .o.e.. ... .o..o...t..

-- 13 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.
Title R G B V A F U N E P H Q S
Freq. 14.02 12.88 8.71 6.82 6.44 6.44 6.06 5.68 5.3 4.55 3.79 2.65 2.65
Plain e t o a i n s h r d i c u
13 9.1 7.5 8.2 7 6.7 6.3 6.1 6 4.3 4 2.8 2.8
Title Y O L T I J C K Z D X -
Freq. 2.27 2.27 1.89 1.52 1.52 1.52 1.14 0.76 0.38 0.38 0.38 - -1
Plain w m f y g p b v k j x q z
2.4 2.4 2.2 2 2 1.9 1.5 0.98 0.77 0.15 0.15 0.1 0.07
.o... .o. .e ...e to .e....e. t... te.t
..t.o.t ...... t.e e.....t.o. .e.? .o.e.e.,
to .e e.....e.t, t.e te.t .ee.. to .e
.o.. e.o... to te.. to .. ..e...e
...t....t.o. o. t.e ......te... .. .t .. .ot
t.e ...e, ot.e. ......te...t... ... .e ..e.
.... .. t.e ....t .ette. ..e..e... o. t.e
..... .o..t.o. o. .o.e.. ... .o..o...t..

-- 14 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.
Title R G B V A F U N E P H Q S
Freq. 14.02 12.88 8.71 6.82 6.44 6.44 6.06 5.68 5.3 4.55 3.79 2.65 2.65
Plain e t o a i n h s r d i c u
13 9.1 7.5 8.2 7 6.7 6.1 6.3 6 4.3 4 2.8 2.8
Title Y O L T I J C K Z D X -
Freq. 2.27 2.27 1.89 1.52 1.52 1.52 1.14 0.76 0.38 0.38 0.38 - -1
Plain w m f y g p b v k j x q z
2.4 2.4 2.2 2 2 1.9 1.5 0.98 0.77 0.15 0.15 0.1 0.07
.o... .o. be .b.e to .e...he. th.. te.t
..tho.t h..... the e.....t.o. .e.?
.o.e.e., to be e.....e.t, the te.t
.ee.. to be .o.. e.o..h to te.. to ..
..e...e ...t..b.t.o. o. the .h....te... ..
.t .. .ot the ...e, othe. .h....te...t...
... be ..e. ...h .. the ....t .ette.
..e..e... o. the ..... .o..t.o. o. .o.e..
... .o..o...t..

-- 15 of 32 --

Frequency
analysis
If you have a long enough text, you sort all
characters by their frequency, then you do the
same with the encrypted text, and the chances are
that those lists will match.
Jbhyq lbh or noyr gb qrpvcure guvf
grkg jvgubhg univat gur rapelcgvba
xrl? Ubjrire, gb or rssvpvrag, gur
grkg arrqf gb or ybat rabhtu gb graq
gb na nirentr qvfgevohgvba bs gur
punenpgref. Vs vg vf abg gur pnfr,
bgure punenpgrevfgvpf znl or hfrq
fhpu nf gur svefg yrggre serdhrapl
be gur hfhny cbfvgvba bs ibjryf naq
pbafbanagf.
Would you be able to decipher
this text without having the
encryption key? However, to
be efficient, the text needs to
be long enough to tend to an
average distribution of the
characters. If it is not the case,
other characteristics may be
used such as the first letter
frequency or the usual position
of vowels and consonants.
Position 0 1 2 3 4 5 6 7 8 9 10 11 12
Plain a b c d e f g h i j k l m
Ciphered N O P Q R S T U V W X Y Z
Position 13 14 15 16 17 18 19 20 21 22 23 24 25
Plain n o p q r s t u v w x y z
Ciphered A B C D E F G H I J K L M

-- 16 of 32 --

Medieval
Cryptography
(1470 – 1949)

-- 17 of 32 --

Cipher machines
The Vigenère cipher
One of the most famous polyalphabetic
ciphers. It is a combination of multiple
applications of the Caesar codes.
Babbage
The Vigenère cipher slayer. The basic
principle is to find the repetitions in the
ciphered words and to check the gap
between these repetitions.
The cipher disk
This disk is a substitution tool that can
be used in monoalphabetic cipher or
polyalphabetic cipher.
The Enigma machine
It is a polyalphabetic cipher with code
modification for each character.

-- 18 of 32 --

The Vigenère cipher
Today is a good day.
P S D
Weather
WeatherWeatherW

-- 19 of 32 --

The Vigenère cipher
Today is a good day.
Weather
PSDTFMJWKOHHUWU
WeatherWeatherW

-- 20 of 32 --

The cipher disk

-- 21 of 32 --

The Vigenère cipher slayer
Weakness
A weakness of the Vigenère encryption: the
key is repeated
Divide
The cipher can be divided into simple
ciphers and decrypted using frequency
analysis.
Key size
Check the gap between these repetitions.
This gap will be used to define the size of
the key.
K1 K2 K3 K4 K5 K6
R F Z L B G
Q N Y E C V
A Q Z C V S
P P Z M R …
K1 Dist. 2 3 4 5 6 8 9 10 12 15 18 24 30 36 72
GSI 18 * * * * *
EOP 72 * * * * * * * * * * *
FDQ 30 * * * * * * *
SSZ 12 * * * * *
RFZLBGQNYE, CVAQZCVSP, PZMRIT, ZIEGHGSI,
MHGKAZEA SV TFYNUGSI ARFKCE, GEOPB
IIFDQQKEHF FS KAP OW RRC, NACLK AHGUG - ?
GAF DQSI SBB DGVN ! –PW-IGK HRFESCE-
FOXGEIRB FC TYEOPM UE OSTEVRNQ SSZ FHH
VMLT, RH SSZ NR TWR IIRB.

-- 22 of 32 --

The Enigma machine
https://www.youtube.com/watch?v=ybkkiGtJmkM

-- 23 of 32 --

Evolution of
Cryptography
(1949 – 1976)

-- 24 of 32 --

The KEY
Is the key
Diffie–Hellman key exchange is a mathematical method of
securely exchanging cryptographic keys over a public
channel and was one of the first public-key protocols.
This method is based on functions easy to apply but
impossible, or extremely difficult to revert called one-way
functions.

-- 25 of 32 --

The KEY
Is the key
Diffie–Hellman key exchange is a mathematical method of
securely exchanging cryptographic keys over a public
channel and was one of the first public-key protocols.
This method is based on functions easy to apply but
impossible, or extremely difficult to revert called one-way
functions.
Choose a secrete number 𝑎 = 3
⇒ 73 𝑚𝑜𝑑 11 = 2
Calculate the common key
⇒ 43 𝑚𝑜𝑑 11 = 9
Choose a secrete number 𝑏 = 6
⇒ 76 𝑚𝑜𝑑 11 = 4
Calculate the common key
⇒ 26 𝑚𝑜𝑑 11 = 9
𝑌𝑋 𝑚𝑜𝑑 𝑃
Share 𝑌 = 7 & 𝑃 = 11
Shared key is
9

-- 26 of 32 --

Modern
Cryptography
(1976 – today)

-- 27 of 32 --

RSA
Description
The algorithm is based on prime number properties — it is
easy to make the product of two primes but very difficult to
factorize.
Euler Totient function
If 𝑛 = 𝑝𝑞, with 𝑝 and 𝑞 being prime
numbers, then 𝜑 𝑛 = 𝑝 − 1 𝑞 − 1
Fermat’s little theorem
If 𝑝 is a prime and 𝑎 an integer such as
gcd 𝑎, 𝑝 = 1, the equation 𝑎𝜑(𝑛) ≡ 1 𝑚𝑜𝑑 𝑝
must be verified.
Euler’s theorem
If gcd 𝑎, 𝑝 = 1 then 𝑎𝜑(𝑛) ≡ 1 𝑚𝑜𝑑 𝑛
Choose 𝑝 = 2 and 𝑞 = 5
⇒ 𝑛 = 10, 𝜑 𝑛 = 4
Choose 𝑒 = 3, so gcd 4, 𝑒 = 1
⇒ public key: 𝑒, 𝑛 = (3, 10)
Choose 𝑑 = 7, so 𝑒 ∗ 𝑑 𝑚𝑜𝑑 𝜑 𝑛 = 1
⇒ private key: 𝑑, 𝑛 = (7, 10)
Decrypt message
⇒ 𝑚𝑑 𝑚𝑜𝑑 𝑛 = 87 𝑚𝑜𝑑 10 = 2
Message 𝑚 = 2
Encrypt message
⇒ 𝑚𝑒 𝑚𝑜𝑑 𝑛 = 23 𝑚𝑜𝑑 10 = 8

-- 28 of 32 --

POST-Modern
Cryptography
(future….)

-- 29 of 32 --

Enter the quantum era
Quantum
This involves using the
properties of quantum
mechanics to secure
communication.
Post-quantum
Post-quantum cryptography is a
new field that is developing
algorithms that are resistant to
quantum attacks.
Homomorphic
This allows data to be encrypted
in such a way that it can be
processed without first being
decrypted.

-- 30 of 32 --

References
Wiki
Diffie–Hellman key exchange
RSA
YouTube
Cryptanalysis of Vigenere cipher
Enigma machine
Others
A brief history of encryption
Frequency analysis

-- 31 of 32 --

Thank you
and open to
questions.

-- 32 of 32 --

