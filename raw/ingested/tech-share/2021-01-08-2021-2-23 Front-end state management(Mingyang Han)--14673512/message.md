# 2021-2-23 Front-end state management(Mingyang Han)

- Message ID: reply-chain-summary-1610100935956
- Author: Mingyang Han
- Posted: 2021-01-08T10:15:35.956Z
- Presentation sources: 0

## Links

- [What's flux](https://facebook.github.io/flux/docs/in-depth-overview)
- [The motivation of redux](https://redux.js.org/understanding/thinking-in-redux/motivation)
- [Why Mobx](https://mobx.js.org/README.html#introduction)

## Attachments


## Raw Message

2021-2-23 Front-end state management(Mingyang Han)
Description: (some intro about this topic)
As the requirements for JavaScript single-page applications have become increasingly complicated, our code must manage more state than ever before.  UI state is also increasing in complexity, as we need to manage active routes, selected tabs, spinners, pagination controls, and so on.
Managing this ever-changing state is hard. If a model can update another model, then a view can update a model, which updates another model, and this, in turn, might cause another view to update. At some point, you no longer understand what happens in your app as you have lost control over the when, why, and how of its state. When a system is opaque and non-deterministic, it's hard to reproduce bugs or add new features.
Let's take a look at how several popular state management ideas solve these problems.
Outline:
Why state management is needed
Introduction to Flux
Introduction to Redux
Pros and cons of Redux
Maybe you need Mobx
Resource Link: (resource link about this topic)
What's flux
The motivation of redux
Why Mobx
Issue link: https://github.com/Esri-DevCenter-Beijing/techshare/issues/109
