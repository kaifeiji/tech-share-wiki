# 2023-09-05 ASR and OpenAI Whisper - Presentation Text

- Message ID: reply-chain-summary-1691142727922
- Author: Nan Zhang
- Posted: 2023-08-04T09:52:07.922Z
- Source files: 1

## SharePoint: ASR and OpenAI Whisper.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/09-05-2023%20ASR%20and%20OpenAI%20Whisper%20-%20Nan%20Zhang/ASR%20and%20OpenAI%20Whisper.pptx?d=wb745482172214df5a8aec12e5c66f22e&csf=1&web=1&e=HkA7ap&xsdata=MDV8MDF8fGQ1NzkwM2JlNTQ0OTRmMjBmNjk3MDhkYmFkYmE0M2VjfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgyOTQ3ODc3MTgxODI1NTF8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UWTVNVEUwTWpjeU56a3lNZz09fGI0N2M4ZWQzOTkzNjQ1NTY5NDQ1MDhkYmFkYmE0M2VhfDU2Y2Q3YzM1YWZkZjQ5ZDhiYzU1MmQzMDkxYTUxOTIz&sdata=RjduVzVCZUZlaG5iejQyNmZlV3FUakZpaSsvdXB2bUw0YjlJWGF5Q0FJST0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\ASR and OpenAI Whisper.pdf

ASR and OpenAI Whisper
Nan Zhang

-- 1 of 41 --

Outlines
-What is ASR ?
-What is Whisper?
-How does Whisper work?
-Whisper prompt.
-How to fine-tune Whisper?

-- 2 of 41 --

What is ASR?

-- 3 of 41 --

ASR： Automatic Speech Recognition
• ASR is a technology that converts spoken words into written text.
-Speech to text.
-Meaningfulness :
- Audio: Recognise speech -> “Wreck a nice beach”

-- 4 of 41 --

History of ASR
• Before 1970s: Only understand numbers and a few words
- Bell Labs: “Audrey”
- IBM: “Shoebox”
1970s:
CMU: Harpy recognized 1,011 words
1980s: HMM(Hidden Markov Model)
KF Lee： Sphinx Recognition System
2014：Paper Deep Speech: Scaling up end-to-end speech recognition kicked off a
renaissance in the field of ASR

-- 5 of 41 --

Evaluation Metrics: WER（Word error rate）
•
• Audio：你吃了吗
• Text： 你吃了么
• WER= 1 / 4 = 25%
• Audio：你吃了吗
• Text： 您吃过了么
• WER= （1 + 1 + 1）/ 4 = 75%
The average WER of human is about 5.8%

-- 6 of 41 --

What is Whisper?

-- 7 of 41 --

Whisper
• A general-purpose speech recognition model published by OpenAI.
• It is trained on a large dataset of diverse audio
• A multitasking model that can perform
• multilingual speech recognition,
• speech translation
• language identification.
• Improved robustness to
• accents,
• background noise，
• technical language.
• Human level robustness and accuracy on English speech recognition.

-- 8 of 41 --

Available models
WER breakdown by language
（57 languages）
There are five model sizes, four with English-only
versions

-- 9 of 41 --

Demo – speed talking
This is the Micro Machine Man presenting the most midget miniature motorcade of Micro
Machines. Each one has dramatic details, terrific trim, precision paint jobs, plus incredible
Micro Machine Pocket Play Sets. There’s a police station, fire station, restaurant, service
station, and more. Perfect pocket portables to take any place. And there are many miniature
play sets to play with, and each one comes with its own special edition Micro Machine vehicle
and fun, fantastic features that miraculously move. Raise the boatlift at the airport marina.
Man the gun turret at the army base. Clean your car at the car wash. Raise the toll bridge. And
these play sets fit together to form a Micro Machine world. Micro Machine Pocket Play Sets, so
tremendously tiny, so perfectly precise, so dazzlingly detailed, you’ll want to pocket them all.
Micro Machines are Micro Machine Pocket Play Sets sold separately from Galoob. The smaller
they are, the better they are.

-- 10 of 41 --

Demo – translate to English
Whisper is an automatic speech recognition system based on 680,000 hours of
multilingual and multitasking data collected on the Internet. We establish that the
use of such a number of data is such a diversity and the reason why our system is
able to understand many accents, regardless of the background noise, to understand
technical vocabulary and to successfully translate from various languages into
English. We distribute as a free software the source code for our models and for the
inference, so that it can serve as a starting point to build useful applications and to
help progress research in speech processing.

-- 11 of 41 --

Demo – accent
One of the most famous landmarks on the Borders, it’s three hills and the myth is
that Merlin, the magician, split one hill into three and left the two hills at the back of
us which you can see. The weather’s never good though, we stay on the Borders with
the mists on the Yildens, we never get the good weather and as you can see today
there’s no sunshine, it’s a typical Scottish Borders day.

-- 12 of 41 --

How does Whisper work?

-- 13 of 41 --

Comparison:
• Unsupervised pre-training techniques
- Train with dataset without label.
- Fine-tune with benchmark dataset.
- Typical model: Wav2Vec 2.0（ Facebook 2020）
- Easy to build dataset.
- Over 1,000,000 hours dataset(Google)
• Supervised pre-training techniques
- Train with benchmark dataset.
- 2021, mixes together 7 pre-existing datasets - > 5140 hours
• Whisper： large scale week supervision.

-- 14 of 41 --

Dataset
• Trained on 680,000 hours of
multilingual and multitask supervised
data
• 96 languages.
• The data is collected from the web.
• Data is preprocessed but without
manual inspection.

-- 15 of 41 --

Approach
• Dataset covers different environments, recording setups, speakers, and languages.
• Filter the transcripts which are not actually human generated but the output of
existing ASR systems.
• Ensure that the spoken language matches the language of the transcript(according
to CLD2).
• Break audio files into 30-second segments.
• Perform de-duplication between the training dataset and the evaluation datasets.

-- 16 of 41 --

Model: encoder-decoder Transformer
Jian shared Transformer in 2020
All audio is re-sampled to 16,000 Hz, and an 80-channel log Mel spectrogram
representation.

-- 17 of 41 --

Model: encoder-decoder Transformer
Compute on 25-millisecond windows with a stride of 10 milliseconds.
• Reduce noise
• Keep time line
• Extract feature

-- 18 of 41 --

Model: encoder-decoder Transformer
Text Tokenizer: byte-level BPE(text tokenizer used in GPT2 )

-- 19 of 41 --

Model: Multitask Format
To reduce this complexity, use one single model perform the entire speech processing pipeline, not
just the core recognition part.

-- 20 of 41 --

Model Evaluation: English Speech Recognition
Zero-shot Whisper models close the gap to
human robustness.
Detailed comparison of effective robustness
across various datasets.

-- 21 of 41 --

Model Evaluation: Multi-lingual Speech Recognition
Correlation of pre-training supervision amount with
downstream speech recognition performance.

-- 22 of 41 --

Model Evaluation: translation
Correlation of pre-training supervision amount with
downstream translation performance.
• X→en Speech translation performance.
• Better performance on the low-resource languages.

-- 23 of 41 --

Model Evaluation: Long-form Transcription
Whisper is competitive with state-of-the-art commercial and open-source ASR systems in long-form
transcription.

-- 24 of 41 --

Model Evaluation: Comparison with Human Performance
Whisper’s performance is close to that of professional
human transcribers

-- 25 of 41 --

Model Analysis: Dataset Scaling
Exactly how important is the raw dataset size to Whisper’s performance？
Performance improves with increasing
dataset size.

-- 26 of 41 --

Model Analysis: Multitask and Multilingual Transfer
Multitask and multilingual transfer improves with scale.
• For small models, performance on English speech
recognition degrades when trained jointly in a
multitask and multilingual setup.
• Multilingual and multitask models benefit more from
scale and eventually outperform models trained on
English data only.

-- 27 of 41 --

How to use whisper?
• OpenAI API endpoint(Convenient, paid)
- Or official Python bindings, official Node.js library.
- POST https://api.openai.com/v1/audio/transcriptions
- Parameters:
- File
- Model
- Prompt
- response_format
- Temperature
- Language
• Price: $0.006/minute
$0.36/hour

-- 28 of 41 --

How to use whisper?
• Local install the open source version(free and offline)
- https://github.com/openai/whisper
- free
- More parameters
- Allow to choose different size of the models.

-- 29 of 41 --

Whisper prompt.

-- 30 of 41 --

Whisper prompts - improve reliability
• Correcting specific words or acronyms that the model often misrecognizes in the audio.
"Hello, and welcome to this Survey123 session. My name is
Ismael Chivite. I am the Survey123 Product Manager, and with
me is Zifeng Wang, a Product Engineer in the team. Together,
we're going to present this Working with Online Surveys
session."
prompt: product manager
prompt: Zhifang wang

-- 31 of 41 --

Whisper prompts – spelling promit and sentence-style promt
- # spelling prompt
- prompt=”GPT-3, ExB, Survey123”
- prompt="ZyntriQix, Digique Plus, CynapseFive, VortiQore V8, EchoNix Array, OrbitalLink Seven,
DigiFractal Matrix, PULSE, RAPT, B.R.I.C.K., Q.U.A.R.T.Z., F.L.I.N.T.”
- #sentence-style prompt
- prompt=”The team members include Zhifang Wang, Yixin, Yue Zhao …"
- prompt="Aimee and Shawn ate doughnuts, omelets at a BBQ."

-- 32 of 41 --

Fine-tune Whisper.

-- 33 of 41 --

Prepare train dataset and test dataset.
Fine-tune Whisper – data and pre-processing
Load datasets.
Resample audio to 16kHz

-- 34 of 41 --

Fine-tune Whisper – load feature extractor
WhisperFeatureExtractor
• It first pads/truncates a batch of audio samples such that all
samples have an input length of 30s.
• Then converting the padded audio arrays to log-Mel spectrograms.

-- 35 of 41 --

Fine-tune Whisper – load WhisperTokenizer
WhisperTokenizer
• WhisperTokenizer is pre-trained on the transcriptions for the 96 pre-
training languages. Consequently, it has an extensive byte-pair that
is appropriate for almost all multilingual ASR applications.

-- 36 of 41 --

Fine-tune Whisper – process dataset
With the feature_extractor and tokenizer.

-- 37 of 41 --

Fine-tune Whisper – Training
Define a Data Collator
• Convert “input_features ” to batched PyTorch tensors
• The labels are un-padded. We first pad the sequences
to the maximum length in the batch.

-- 38 of 41 --

Fine-tune Whisper – Training
Load a Pre-Trained Checkpoint
Define the Training Arguments

-- 39 of 41 --

Fine-tune Whisper – Training
Forward the training arguments to the Trainer along with our model, dataset and data collator
function:
Train
Transcribe with the new model!

-- 40 of 41 --

References:
•https://github.com/openai/whisper
•https://cdn.openai.com/papers/whisper.pdf
•https://huggingface.co/blog/fine-tune-whisper
•https://www.assemblyai.com/blog/what-is-asr/

-- 41 of 41 --

