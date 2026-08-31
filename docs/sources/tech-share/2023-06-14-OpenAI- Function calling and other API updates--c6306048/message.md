# OpenAI: Function calling and other API updates

- Message ID: reply-chain-summary-1686713073659
- Author: Zhifang Wang
- Posted: 2023-06-14T03:24:33.659Z
- Presentation sources: 0

## Links

- [https://openai.com/blog/function-calling-and-other-api-updates](https://openai.com/blog/function-calling-and-other-api-updates)
- [Function calling and other API updatesWe’re announcing updates including more steerable API models, function calling capabilities, longer context, and lower prices.openai.com](https://openai.com/blog/function-calling-and-other-api-updates)

## Attachments


## Raw Message

OpenAI: Function calling and other API updates
https://openai.com/blog/function-calling-and-other-api-updates
new function calling capability in the Chat Completions API
updated and more steerable versions of gpt-4 and gpt-3.5-turbo
new 16k context version of gpt-3.5-turbo (vs the standard 4k version)
75% cost reduction on our state-of-the-art embeddings model
25% cost reduction on input tokens for gpt-3.5-turbo
announcing the deprecation timeline for the gpt-3.5-turbo-0301 and gpt-4-0314 models
"Function calling" may help us in our various research work:
You can define multiple external function signatures inside each /chat/completions call (just as inline multiple "ChatGPT plugins")
According to each function signature, the Chat API will determine when and which function needs to call (like a small built-in intent agent)
Make it more confident to output structured data (e.g. JSON) as you defined, without spending tons of prompt to teach it to do so.
Function calling and other API updates
We’re announcing updates including more steerable API models, function calling capabilities, longer context, and lower prices.
openai.com
