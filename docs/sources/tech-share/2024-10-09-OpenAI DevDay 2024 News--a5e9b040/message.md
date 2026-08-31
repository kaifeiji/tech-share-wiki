# OpenAI DevDay 2024 News

- Message ID: reply-chain-summary-1728466718461
- Author: Zhifang Wang
- Posted: 2024-10-09T09:38:38.461Z
- Presentation sources: 0

## Links

- [Realtime API](https://openai.com/index/introducing-the-realtime-api)
- [Vision fine-tuning](https://openai.com/index/introducing-vision-to-the-fine-tuning-api)
- [Prompt Caching](https://openai.com/index/api-prompt-caching)
- [Model Distillation](https://openai.com/index/api-model-distillation/)
- [Introducing Structured Outputs in the API](https://https//openai.com/index/introducing-structured-outputs-in-the-api/%C2%A0)
- [Introducing canvas for ChatGPT](https://openai.com/index/introducing-canvas/)

## Attachments


## Raw Message

OpenAI DevDay 2024 News
OpenAI DevDay 2024 was hosted in San Francisco on 10/1. Below are the new features released at the event that you can try now:
Realtime API
Similar to ChatGPT’s Advanced Voice Mode, the Realtime API supports natural speech-to-speech conversations using the six preset voices already supported in the API.
The Realtime API is a stateful, event-based API that communicates over a WebSocket.
Vision fine-tuning
Fine-tune a model with images, in addition to text. Available for gpt-4o-2024-08-06 model.
Prompt Caching
Allows developers to reduce costs and latency. By reusing recently seen input tokens, developers can get a 50% discount and faster prompt processing times.
Transparent to developers, no code change required.
Model Distillation
Allows you to leverage the outputs of a large model to fine-tune a smaller model, enabling it to achieve similar performance on a specific task. This process can significantly reduce both cost and latency, as smaller models are typically more efficient.
Other recent changes:
Introducing Structured Outputs in the API
A new feature designed to ensure model-generated outputs will exactly match JSON Schemas provided by developers.
Supports in both function calling and`/completions` response.
Introducing canvas for ChatGPT
A new interface for working with ChatGPT on writing and coding projects that go beyond simple chat. Canvas opens in a separate window, allowing you and ChatGPT to collaborate on a project. This early beta introduces a new way of working together—not just through conversation, but by creating and refining ideas side by side.
