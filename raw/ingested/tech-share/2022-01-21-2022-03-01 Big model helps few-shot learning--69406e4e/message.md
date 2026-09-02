# 2022-03-01 Big model helps few-shot learning

- Message ID: reply-chain-summary-1642734567909
- Author: Yue Zhao
- Posted: 2022-01-21T03:09:27.909Z
- Presentation sources: 1

## Links

- [https://event.baai.ac.cn/activities/172](https://event.baai.ac.cn/activities/172)
- [智源社区活动北京智源人工智能研究院，2021 北京智源大会，2020 北京智源大会，2019 北京智源大会。event.baai.ac.cn](https://event.baai.ac.cn/activities/172)

## Attachments

- [Yue_Few-shot-learning in NLP.pptx](https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/03-01-2022%20Few%20shot%20learning%20in%20NLP%20-%20Yue/Yue_Few-shot-learning%20in%20NLP.pptx?d=w2bf274fc47f1411493c4586c9111db7e&csf=1&web=1&e=10DXwo)

## Raw Message

2022-03-01 Big model helps few-shot learning
(This presentation will be given in Chinese.)
Description
Learning from a huge set of labeled examples is the predominant approach for many NLP tasks， but in real-world we only have a small number of labeled examples, making few-shot learning a difficult task. Because applying standard supervised learning to small training sets often performs poorly; many problems are difficult to grasp from just looking at a few examples.
With the rise of pretrained language models(PLMs) such as GPT, BERT and RoBERTa, we have a new solution to achieve this goal：
Introduce PatternExploiting Training (PET), a semi-supervised training procedure that reformulates input examples as cloze-style phrases to help language models understand a given task.
These phrases are then used to assign soft labels to a large set of unlabeled examples.
Finally, standard supervised training is performed on the resulting training set. For several tasks and languages, PET outperforms supervised training and strong semi-supervised approaches in lowresource settings by a large margin.
In this techshare I will show you how big model helps with few-shot learning.
Outline (TBD)
Resource link (TBD)
Tech share Info (TBD)
PPT link
Comment
