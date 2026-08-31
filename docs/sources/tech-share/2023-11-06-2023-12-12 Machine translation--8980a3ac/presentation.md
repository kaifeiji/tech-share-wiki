# 2023-12-12 Machine translation - Presentation Text

- Message ID: reply-chain-summary-1699282291830
- Author: Ruth Jiateng Xu
- Posted: 2023-11-06T14:51:31.830Z
- Source files: 1

## SharePoint: Jiateng-2023techshare-translation.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/12-12-2023%20Machine%20Translation%20-%20Jiateng/Jiateng-2023techshare-translation.pptx?d=wba7d26b0bc664f82963438111beeddbf&csf=1&web=1&e=D8QxVk
- Local source: data\teams\files\Jiateng-2023techshare-translation.pdf

Ruth Jiateng Xu
Machine Translation

-- 1 of 13 --

Why Machine Translation (MT)
• Survey123 supports new machine translation feature
- How does it work? Which one is better?
• Not only text to text translation
- 闽南语 which does not have text representation (Dec 2022)
- Trending HeyGen video to video
• Remove communication barriers
- Consecutive translation / simultaneous translation
- Different forms (text, speech, gesture, video)
- Human to human / entity to entity

-- 2 of 13 --

Difficulties
• Morphology
- Finnish
• Syntax
- Double negative in Russian
- 私の名前は加藤ではありません
• Semantic
- Polysemy
- Context
• Metaphor
- 成功“支付”
• Language is developing
- i人，e人
• More than 6000 languages

-- 3 of 13 --

MT History
• World War 2
• 1949 Machine translation as a coding and decoding problem
• 1966 Automatic Language Processing Advisory Committee reported failure
…
• Late 1980s Resurgence of research interest
- Rule based
- Early attempts at neural based translation not success
- Statistical machine translation
- Back to neural networks
• 2005 Public adoption
- 90%+

-- 4 of 13 --

MT Vauquiois Triangle
Source： I was better
Direct： 我曾是更好
Transfer： I be<pt> good<er>
Interlingua: ************

-- 5 of 13 --

MT Methods
• Rule based
- analyze -> lemma -> transfer -> lemma -> generate
• Corpus based
- Statistical machine translation (SMT)
- Neural machine translation (NMT)

-- 6 of 13 --

Corpus Based
• Data source
- Tokenizer
- Parser
- Lower case
- Replace number
- Punctuation
• Evaluation
- Human
- BLEU

-- 7 of 13 --

Statistical Machine Translation (SMT)
• Word-based SMT (IBM1 1990s)
- I am happy
- 我 很 开心
- I -> 我 70%
• Log-linear model combines more modals together
- Language modal: p(I am happy) = p(I | <s>)* p(am | I)* p(happy | am)
- log(p(word-based SMT)) + log(p(n gram language modal)) + log(p(word count modal))
• Phrase-based translation
- Do word-based first
- Find all phrases that matches e.g. 很久不见 <-> long time no see
• Advanced SMT
- Pre-reordering
- I am happy too <-> 我很开心也
- Hierarchical phrases
- I am happy too <->我也很开心
• Use Neural network to replace translation modal and language modal

-- 8 of 13 --

Neural Machine Translation (NMT)
• Encoder decoder
- 1 hot representation （1 0 0 0 0 0 0 0 0 0 …）
- Word embedding (500-1000 dim)
- RNN / LSTM
- Greedy search / beam search

-- 9 of 13 --

Neural Machine Translation (NMT)
• Use attention to replace RNN (2015)
- Overcome the fixed-size limitation
• Multiple languages translation
- Pivot based translation
- Multi-task learning

-- 10 of 13 --

Google translatotron 3
• S2S translation
• Learn from monolingual data

-- 11 of 13 --

DEMO: Meta SeamlessExpressive
• Universal Speech Translator
• Preserve the voice, the thone, and the
expression

-- 12 of 13 --

-- 13 of 13 --

