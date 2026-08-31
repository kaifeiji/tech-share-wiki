# 2024-04-16 A Comprehensive Survey on Deep Music Generation - Presentation Text

- Message ID: reply-chain-summary-1705979479641
- Author: Jia Cheng
- Posted: 2024-01-23T03:11:19.641Z
- Source files: 1

## SharePoint: tech share jia cheng 2024.04.16.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/04-16-2024%20A%20Comprehensive%20Survey%20on%20Deep%20Music%20Generation%20-%20Jiacheng/tech%20share%20jia%20cheng%202024.04.16.pptx?d=w144735c8760d4f708f868b78388b4e41&csf=1&web=1&e=QrnU8Z
- Local source: data\teams\files\tech share jia cheng 2024.04.16.pdf

A Comprehensive Survey
on Deep Music Generation
Cheng Jia

-- 1 of 43 --

TABLE OF
CONTENT
01.
02.
Introduction
Related Work
03. Music Representation
04. Music Datasets
05. Music Generation
06. Challenage
07. Integrated ideas for Earth

-- 2 of 43 --

01. Introduction
Understanding the Universality of Music

-- 3 of 43 --

American poet Henry Wadsworth
Longfellow once said, “Music is the
universal language of mankind."
The relationship between score and real sound is
similar to that between text and speech.

-- 4 of 43 --

Levels of Music
Generation
Score
symbolic and abstract
visual expression
top
Performance
The semantics and
expression of music
middle
Sound
a set of continuous and
concrete signal form
encoding all the details
we can hear.
bottom

-- 5 of 43 --

Music generation process
• The top level corresponds to score generation;
• The middle level corresponds to performance generation;
• The bottom level corresponds to audio generation;

-- 6 of 43 --

Related Work
Evolution of Music Generation Methods
02.

-- 7 of 43 --

Researches on generating music of
different levels

-- 8 of 43 --

Previous
Research
Traditional music generation
Deep music generation
1. rule-based music generation
2. probability model
3. use neural networks to learn
music features
use computers utilizing deep
learning network architectures
to automatically generate
music

-- 9 of 43 --

rule-based
$752,000
86%
P-model
neural network
the main idea is to use specific
rules or grammar for algorithmic
composition.
different rules need to
be created according to
different types of music
Total revenue in
2022
Market share in
global
including Markov model and
hidden Markov model
use neural networks to learn music features,
and then exploit the features automatically
learned by the neural networks to
continuously generate new music fragments
Traditional
generation
only produce
subsequences existing in
the original data, and the
model has no memory
early RNNs have
problems such as
gradient disappearance

-- 10 of 43 --

Deep Music
Generation
Represent significant contributions to deep music generation across different eras.

-- 11 of 43 --

Melody RNN
Anticipation-RNN
An RNN-based model that
improved the ability to learn long-
term structures
A novel RNN model that allows the
enforcement of user-defined
positional constraints.

-- 12 of 43 --

MusicVAE
TP-LSTM-NADE and
BALSTM
A hierarchical variational
autoencoder model capable of
capturing the long-term structure
of polyphonic music with excellent
interpolation and reconstruction
performance.
Utilizes a set of parallel, tied-weight
recurrent networks for prediction
and composition of polyphonic
music, preserving translation-
invariance of the dataset.

-- 13 of 43 --

GAN-based
MidiNet
MuseGAN
A GAN-based model for generating
melody one bar at a time, with a
novel conditional mechanism based
on chords.
Considered the first model capable
of generating multi-track
polyphonic music.

-- 14 of 43 --

Transformer
REMI
Utilizes Transformer architecture for
creating music with long-term
structure, showing great potential.
REpresentation-aware Music
Transformer, A new music
representation method combined
with the language model
Transformer XL, used for generating
popular piano music.

-- 15 of 43 --

Music Representation
Music representations for deep generation
03.

-- 16 of 43 --

-- 17 of 43 --

-- 18 of 43 --

-- 19 of 43 --

Representation
Music
Symbolic
1 D/2D 1 D	Others 2D
discrete and include musical concepts
such as pitch, duration, chords and so on
Audio
continuous, pay more attention to purely
continuous and rich acoustic information
Event-based
Sequence-based
Pianoroll
Text
Word2cvec
Graph
Music XML
Waveform Spectrogram
Magnitude
spectrogram
Mel spectrogram
Constant-Q Transform
spectrogram

-- 20 of 43 --

1D Symbolic:
Symbolic music representations
are usually discrete and include
musical concepts such as pitch,
duration, chords and so on.

-- 21 of 43 --

2D Symbolic:
Another music representation
method draws the notes played over
time as a 2D matrix by sampling time.
The pianoroll
representation of a music piece is
inspired by the automatic piano.
There will be a continuous roll of
perforated paper in the automatic
piano, and each perforation
represents a note control
information.

-- 22 of 43 --

Other Symbolic:
Word2vec
Representing music using Word2Vec
involves transforming musical data
into a format that Word2Vec can
process, such as sequences of
musical events or symbolic
representations of music.

-- 23 of 43 --

Other Symbolic:
MusicXML
MusicXML is a file format designed for
representing music notation in a digital format.
It provides a way to encode musical scores,
including information about notes, rhythms,
dynamics, articulations, and other musical
symbols, in a structured and standardized
manner that can be easily interpreted by
software applications.

-- 24 of 43 --

Music21:
a Python-based toolkit for computer-aided
musicology.

-- 25 of 43 --

Music21
`Music21` is a versatile Python library
designed for computer-aided musicology.
It facilitates the analysis, searching, and
transformation of music. Whether it’s
creating simple melodies or analyzing vast
datasets of musical scores, `music21` is
adaptable and user-friendly.

-- 26 of 43 --

Example:

-- 27 of 43 --

Chordify:

-- 28 of 43 --

Music Datasets
04.

-- 29 of 43 --

Datasets overview
Since the development of
automatic music generation, a
variety of music datasets have
been born, covering music
genres such as folk, pop, jazz,
etc.
The storage forms include MIDI,
pianoroll, audio, musicxml and
so on.

-- 30 of 43 --

Music Caps
MusicCaps provides:
(1) a free-text caption consisting of four sentences on
average, describing the music.
(2) a list of music aspects, describing genre, mood,
tempo, singer voices, instrumentation, dissonances,
rhythm, etc.
A highquality music caption dataset.
This dataset includes 5.5k music clips(10s), each paired with
corresponding text descriptions in English, written by ten
professional musicians.

-- 31 of 43 --

YouTube8M-MusicTextClips dataset
Structure:
(1) video-id
(2) Start
(3) End
(4) Label
The YouTube-8M dataset is a large scale video dataset, which includes more than 7
million videos with 4716 classes labeled by the annotation system.
The dataset consists of three parts: training set, validate set, and test set.

-- 32 of 43 --

MusicNet
Structure:
MusicNet is a collection of 330 freely-licensed classical music recordings, together
with over 1 million annotated labels indicating the precise time of each note in every
recording, the instrument that plays each note, and the note's position in the metrical
structure of the composition. The labels are acquired from musical scores aligned to
recordings by dynamic time warping.

-- 33 of 43 --

Deep Music Generation
MusicLM: Generating Music From Text
05.

-- 34 of 43 --

MusicLM
A model generating high-fidelity music from text descriptions such as "a calming
violin melody backed by a distorted guitar riff".
MusicLM casts the process of conditional music generation as a hierarchical
sequence-to-sequence modeling task, and it generates music at 24 kHz that remains
consistent over several minutes.

-- 35 of 43 --

A
Audio Generation From Rich
Captions
L
Text, Melody, Painting
Caption Conditioning
C D
Long Generation and Story
Mode
Generation Diversity

-- 36 of 43 --

Technical details in MusicLM
MusicLM uses three models
to extract audio
representations serving as
conditioning inputs for
autoregressive music
generation: SoundStream,
w2v-BERT, and MuLan.

-- 37 of 43 --

Evaluation
MusicLM outperforms Mubert and Riffusion in both
audio quality and consistency with input text
descriptions.
The results also suggest that separating semantic
modeling from acoustic modeling is beneficial for
generating music consistent with textual descriptions.

-- 38 of 43 --

Challenges.
06.

-- 39 of 43 --

Structure
The generated music lacks
long-term structure
Closure
The distribution of the music
generated by the data-driven
deep learning algorithm is close to
that of training dataset. Creativity
is the extrapolation of outlier
patterns beyond the observed
distribution.
Creativity Emotion
Some of the current models
can only generate fixed-
length music segments, while
others can generate music of
arbitrary length.
The research on emotional
music is not much, and the
classification of emotion is
relatively simple.

-- 40 of 43 --

Stlye
the music style characteristics
generated are often consistent
with the music styles of training
datasets.
Iteraction
It is laborious to realize automatic
music improvisation, which
involves a combination of skills
that are difficult to reproduce
algorithmically.
Ipromptu Evaluation
For now, the interaction
during music generation
process is insufficient, and
users are unable to add more
complex constraint
information
Different research is not
completely inconsistent in
the evaluation methods for
generated music.

-- 41 of 43 --

Integrated ideas for Earth.
07.

-- 42 of 43 --

ArcGIS Earth
Earth Movie
Earth Mobile
Creating background music for an Earth
movie using AI.
"By associating geographical features such as terrain and topography with
musical styles through prompts and training, users can mark a certain
geographical area on their phones. This will generate a piece of geographical
music based on the terrain and other user-input information for that area."

-- 43 of 43 --

