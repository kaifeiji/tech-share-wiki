# 2025-10-21 LLM & Math reasoning - Presentation Text

- Message ID: reply-chain-summary-1756176580910
- Author: Jian Wang
- Posted: 2025-08-26T02:49:40.910Z
- Source files: 1

## SharePoint: 20251028_Jian_LLM-and-MATH.pdf

- Source URL: https://esriis.sharepoint.com/:b:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20251028_Jian_LLM-and-MATH.pdf?csf=1&web=1&e=asU17g&isSPOFile=1&xsdata=MDV8MDJ8fDk4NmZmNThhZDYyOTQ0NDQyOTA4MDhkZTE1Y2JhYWE5fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg5NzIxNjE2MTg5NDYzMTJ8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMyTVRZeE9UTTJNRFUzTUE9PXxmZjJjNTZjMzU4Y2E0M2RiMjlmNTA4ZGUxNWNiYWFhOHxhZDE4NmFkMTVkYzg0MjViOGE4ZTMxMzgyMzVlNDI2Ng%3D%3D&sdata=cGN4amNoYVNsb2R4OEdvSWhUUkh5NDF1U3VHcWtRMzlRckorUE02Ry9yaz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20251028_Jian_LLM-and-MATH.pdf

LLM & MATH
REASONING
Jian Wang
2025-10-28

-- 1 of 29 --

Content
Achievement
Limitation
CAS
Improvement
Conclusion
Reference

-- 2 of 29 --

Code from context Code by chatting

-- 3 of 29 --

Advanced version of
Gemini Deep Think
5/6 IMO problems
Google DeepMind has
ongoing collaborations
with the mathematical
community, but we are still
only at the start of AI9s
potential to contribute to
mathematics.

-- 4 of 29 --

HLE, Humanity9s Last Exam

-- 5 of 29 --

Math Benchmarks
GSM(Grade School Math) 8K MATH FrontierMath

-- 6 of 29 --

-- 7 of 29 --

AIME - American
Invitational
Mathematics Exam
15 problems / 3 hour

-- 8 of 29 --

Hours or days / problem

-- 9 of 29 --

-- 10 of 29 --

-- 11 of 29 --

-- 12 of 29 --

Architecture
Deterministic
Stochastic

-- 13 of 29 --

Continuous VS Discrete
Math
LLM

-- 14 of 29 --

Strawberry

-- 15 of 29 --

Exact calculation VS Guess from context
Math
LLM

-- 16 of 29 --

Training data
- Math is a tiny slice of the vast dataset
- Tokenization of Numbers and Symbols Matters
- Lack of Multimodal Math data
- Quality and Correctness
As a result, they don9t develop a robust math reasoning ability from their
training.

-- 17 of 29 --

-- 18 of 29 --

Defect
Fragile Multi-Step Reasoning
LLMs' multi-step reasoning is fragile; a minor
error in early steps can cascade, misleading
subsequent steps without self-correction.
Inconsistent Reasoning Paths
Due to inherent randomness, LLMs can
generate inconsistent reasoning paths for the
same problem, leading to varying answers.
Lack of Backward Reasoning
LLMs lack backward reasoning (e.g., proof by
contradiction), processing information
unidirectionally rather than working backward
from a conclusion.
Surface-Level Understanding
LLMs often grasp superficial cues rather than
truly understanding the problem, leading to
irrelevant or off-topic responses.
Brittleness to Problem Variations
LLMs are brittle to small problem variations;
even minor changes can significantly
challenge the model's ability to respond
correctly.

-- 19 of 29 --

CAS (Computer Algebra System)

-- 20 of 29 --

From Chat to Reasoning
Chat LLM
Chat GPT, DeepSeek V1
Reasoning LLM
Gemini 2.5 Pro, OpenAI o3, DeepSeek R1

-- 21 of 29 --

Fine-Tuning on Math Data
- WizardMath (2024)
- OpenAI GPT-4o
High-quality reasoning traces are hard to get!

-- 22 of 29 --

RLHF (Reinforcement Learning from Human Feedback)
- Process supervision and feedback during
training
- Focus on the process, not just the outcome.
Verifying a step is non-trivial!

-- 23 of 29 --

COT & Self-Consistency
Chain of Thought
Not foolproof!
Self-Consistency
Expensive!

-- 24 of 29 --

Tool Integration
- Agent like CAS, OCR
When and how?

-- 25 of 29 --

Formal proof methods
Lean
Mathlib
AlphaGeometry &
AlphaProof
Natural Number Game (2+2=4)
In early stages and mostly experimental

-- 26 of 29 --

Advanced version of Gemini Deep Think
1
Parallel thinking
Simultaneously explore and combine multiple possible
solutions
2
Reinforcement Learning
Multi-step reasoning
3
Corpus
High-quality solutions to mathematics problems
Problem-solving data
Theorem-proving data
4
Prompt
General hints and tips on how to solve IMO problems

-- 27 of 29 --

Conclusion
LLMs alone don¾t inherently do math correctly.
Through smarter prompting, tool use, targeted training, and hybrid designs, we¾ve significantly improved LLM
math performance.
Even then, there are gaps (like geometry insights or novel proofs) where we don¾t yet have a complete solution.
The current best practice is to use LLMs¾ strengths (flexibility, language understanding) in tandem with symbolic
methods¾ strengths (precision, reliability).
Combine natural language fluency with rigorous reasoning - including verified reasoning in formal languages - will
become invaluable tools for mathematicians, scientists, engineers, and researchers, helping us advance human
knowledge on the path to AGI.

-- 28 of 29 --

Reference
why-large-language-models-struggle-with-mathematical-reasoning
the-gap-between-answers-and-reasoning-evaluating-llms-on-mathematical-tasks
https://ineqmath.github.io
https://epoch.ai/benchmarks
https://github.com/hendrycks/math/
https://ar5iv.labs.arxiv.org/html/2402.00157
https://lean-lang.org

-- 29 of 29 --

