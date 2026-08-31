# 2023-11-07 Flash Attention

- Message ID: reply-chain-summary-1696902395531
- Author: Kuan Jiang
- Posted: 2023-10-10T01:46:35.531Z
- Presentation sources: 0

## Links

- [11-07-2023 Flash Attention - Kuan Jiang.pptx](https://esriis.sharepoint.com/:p:/s/beijing/ESPQcY4h2Q1Fsu7xzc5ffCUBJ3EGg-kCyyPYKvL8xYgX_w)
- [Attention Is All You Need](https://browse.arxiv.org/pdf/1706.03762.pdf)
- [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://browse.arxiv.org/pdf/2205.14135.pdf)
- [FlashAttention-2:](https://tridao.me/publications/flash2/flash2.pdf)

## Attachments


## Raw Message

2023-11-07 Flash Attention
Description:
Transformers are slow and memory-hungry on long sequences, since the time and memory complexity of self-attention are quadratic in sequence length. Approximate attention methods have attempted to address this problem by trading off model quality to reduce the compute complexity, but often do not achieve wall-clock speedup.
FlashAttention, an IO-aware exact attention algorithm that uses tiling to reduce the number of memory reads/writes between GPU high bandwidth memory (HBM) and GPU on-chip SRAM. It enable longer context in Transformers, yielding higher quality models(0.7 better perplexity on GPT-2 and 6.4 points of lift on long-document classification) and entirely new capabilities: the first Transformers to achieve better-than-chance performance on the Path-X challenge(seq. length 16K, 61.4% accuracy) and Path-256 (seq. length 64K, 63.1% accuracy).
Resource Link:
Attention Is All You Need
FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness
FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning
Tech share info:
PPT file link (SharePoint link): 11-07-2023 Flash Attention - Kuan Jiang.pptx
Issue Link:  2023-11-07 Flash Attention
Presentation language:
This presentation will be in Chinese
Related Previous Presentations:
None
