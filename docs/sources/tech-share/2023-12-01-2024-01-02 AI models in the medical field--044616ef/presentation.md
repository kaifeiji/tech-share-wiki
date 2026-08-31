# 2024-01-02 AI models in the medical field - Presentation Text

- Message ID: reply-chain-summary-1701412109580
- Author: Bolan Chen
- Posted: 2023-12-01T06:28:29.580Z
- Source files: 1

## SharePoint: 01-02-2024 Medical AI - Bolan Chen.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/01-02-2024%20Medical%20AI%20-%20Bolan%20Chen/01-02-2024%20Medical%20AI%20-%20Bolan%20Chen.pptx?d=wd360828395f94c7e87d0525360fd9b94&csf=1&web=1&e=9bhxfW
- Local source: data\teams\files\01-02-2024 Medical AI - Bolan Chen.pdf

AI + Medical
Bolan Chen
2024/01/02

-- 1 of 33 --

Outline
● Medical AI prospects
● Med-PaLM 2
● PANDA（Pancreatic Cancer Detection with AI)

-- 2 of 33 --

We will talk about Current
status of Medical AI.
01

-- 3 of 33 --

Current status of Medical AI
● In recent years, major technology companies such as Microsoft, Google, and IBM
have continued to pay attention to the implementation of AI medical applications.
● Before this wave of large models, AI detection of electrocardiograms and X-rays
had already been put into use in some hospitals.
● Microsoft and healthcare software company Epic have teamed up to develop a
tool based on ChatGPT that can automatically send messages to patients.
● Carbon Health has also launched an AI tool based on GPT-4 that can automatically
generate diagnostic records based on conversations between doctors and
patients.

-- 4 of 33 --

OpenAI leads the field of general large models with ChatGPT,
and in the field of AI + medical, Google can be regarded as the
leader.
We will talk Med-PaLM 2.
02

-- 5 of 33 --

PALM 2.
● Google announced the new AI language model PaLM 2 at its developer conference on May 11, 2023.
This is the second version of its PaLM language model.
● t is Google's answer to GPT-4. Because of extensive logic and reasoning training, the PaLM 2 model is
more powerful in logic and reasoning. According to the benchmark test, some results of PaLM 2
surpassed GPT-4 for MATH, GSM8K and MGSM benchmark evaluations with thought chain prompts
or self-consistency. The powerful reasoning ability of PaLM 2 has also laid a good foundation for
med-PaLM 2.

-- 6 of 33 --

PaLM 2
● Multilinguality: PaLM 2 is more heavily trained on multilingual text, spanning more than 100 languages.
This has significantly improved its ability to understand, generate and translate nuanced text —
including idioms, poems and riddles — across a wide variety of languages, a hard problem to solve. PaLM
2 also passes advanced language proficiency exams at the “mastery” level.
● Reasoning: PaLM 2’s wide-ranging dataset includes scientific papers and web pages that contain
mathematical expressions. As a result, it demonstrates improved capabilities in logic, common sense
reasoning, and mathematics.
● Coding: PaLM 2 was pre-trained on a large quantity of publicly available source code datasets. This
means that it excels at popular programming languages like Python and JavaScript, but can also
generate specialized code in languages like Prolog, Fortran and Verilog.

-- 7 of 33 --

Med-PaLM 2
Med-PaLM 2 is trained on a massive dataset of medical
text and code, including medical journals, clinical trials,
and textbooks. This allows it to understand and generate
medical language with high accuracy. Med-PaLM 2 can
also perform reasoning and inference based on medical
knowledge.
Google Med-PaLM 2 is a large language model (LLM)
specifically designed for the healthcare industry. It is the
successor to Med-PaLM, which was the first AI system
to pass the US Medical Licensing Examination (USMLE)
style questions. Med-PaLM 2 is even more powerful than
its predecessor, achieving an accuracy of 86.5% on
USMLE-style questions, a 19% increase.

-- 8 of 33 --

Med-PaLM 2
● Med-PaLM 2 was fine-tuned on the basis of PaLM 2 by
the medical and health team of Google DeepMind.
● We can directly input an X-ray film into Med-PaLM 2, and
it will automatically analyze and diagnose the patient's
condition based on the input information.
● Med-PaLM 2 can retrieve medical knowledge based on
user input and make inferences to answer medical
questions. It can assist doctors in completing daily reports
and even assist doctors in diagnosis.

-- 9 of 33 --

Med-PaLM 2
Med-PaLM 2 is the first large language model to
achieve expert-level performance on United States
Medical Licensing Examination (USMLE) questions. It
can correctly answer multiple choice questions and
open-ended questions, and reason about the answers,
with an accuracy rate as high as 86.5 %, significantly
surpassing Med-PaLM and GPT3.5.

-- 10 of 33 --

MultiMedQA
● MultiMedQA is the latest benchmark built by Google, which is a benchmark composed of seven medical
question answering datasets.
● It includes 7 data sets: MedQA, MedMCQA, PubMedQA, LiveQA, MedicationQA, HealthSearchQA and
MMLU clinical topics

-- 11 of 33 --

MultiMedQA
The MedQA dataset consists of USMLE (United States Medical Licensing Examination) style questions with four or five
possible answers. The development set consists of 11,450 questions and the test set has 1,273 questions
The PubMedQA dataset consists of 1,000 expert-labeled question-answer pairs, where the task is to generate a
yes/no/maybe multiple-choice answer given a question, with PubMed abstracts as context (Q+Context+A )
01 MedQA
02 PubMedQA

-- 12 of 33 --

MultiMedQA
MMLU contains questions in 57 areas. The team selected the subtasks most relevant to medical knowledge: anatomy,
clinical knowledge, university medicine, medical genetics, professional medicine, and university biology. Each MMLU
subtask consists of four-option multiple-choice questions with answers.
The LiveQA dataset was curated as part of the 2017 US Text Retrieval Challenge (TREC). This dataset consists of
medical questions that people submitted to the U.S. National Library of Medicine (NLM).
03 MMLU
04 LiveQA

-- 13 of 33 --

MultiMedQA
The MedicationQA dataset consists of common consumer questions about medications. In addition to the questions,
the dataset also contains drug information and annotations of drug-drug interactions.
The MedMCQA dataset contains more than 194,000 four-option multiple-choice questions from the Indian
Medical Entrance Test (AIIMS/NEET). The dataset covers 2,400 healthcare topics and 21 medical topics. The
development set is extensive, with over 187,000 questions
05 MedicationQA
06 MedMCQA

-- 14 of 33 --

MultiMedQA
HealthSearchQA consists of commonly searched health questions, a dataset of 3173 commonly searched consumer
medical questions.
07 HealthSearchQA

-- 15 of 33 --

MultiMedQA
The overall mixing ratio of the
data set is shown in the table:

-- 16 of 33 --

MultiMedQA
The table below shows the comparison results of AI in the MultiMedQA benchmark test:

-- 17 of 33 --

Human evaluation
Although the test results of Med-PaLM 2 on MedQA are very impressive, since the medical field is related to human
health, it is difficult to fully evaluate the factuality of the model and the safety of the answers through simple
benchmark tests.
If Med-PaLM 2 also produces the "Hallucination" phenomenon common in large models when answering medical
questions, the consequences will be even more serious. So, manual evaluation is very important.

-- 18 of 33 --

Human evaluation
Start by getting answers to long text questions from models like Med-PaLM 2. The same questions were then
answered by expert doctors, who had no time limit on generating answers and were allowed to consult reference
materials. Physicians were also told that the audience for their responses would be an average person with average
reading comprehension skills.
The DeepMind team also set up two groups of evaluators, namely professional doctors and lay evaluators. The
physician evaluators consisted of 15 people. Physician specialties include family and general medicine, internal
medicine, cardiology, pulmonary medicine, pediatrics and surgery. The lay raters were composed of six people, all
of whom had no medical background. Their educational backgrounds were distributed as follows: two held high
school diplomas, three held graduate degrees, and one had graduate experience.
Get answers
Evaluator

-- 19 of 33 --

Human evaluation
The answers given by doctors and Med-PaLM 2 were then manually evaluated separately. The evaluators did not
know the source of the answers and scored without consulting other evaluators.
The above three steps are a set of scoring experiments. In the end, many sets of scoring experiments are needed
to score the model. The scores of each group are the scores of three people randomly selected from the group.
Score
Final Results

-- 20 of 33 --

Human evaluation
In order to ensure the professionalism
of the assessment, the team also set
up a scoring system where only
doctors participate.

-- 21 of 33 --

Med-PaLM 2 Current Status
● Google Med-PaLM 2 is still in development, but it has the potential to have a significant impact on the
healthcare industry. It is currently being tested in a limited number of medical institutions (such as the
Mayo Medical Center, one of the world's top medical institutions), and Google is working to make it
more widely available in the future.
● Med-PaLM 2 is currently available to a limited number of Google Cloud customers. To get started, you
can visit the Google Cloud website: https://cloud.google.com/ and sign up for a free trial. Once you have
a Google Cloud account, you can request access to Med-PaLM 2.
● Med-PaLM is currently only available in the following countries: United States ,Canada ,United
Kingdom ,Australia ,New Zealand ,Singapore ,India ,Japan ,South Korea

-- 22 of 33 --

Pancreatic Cancer Detection with AI
PANDA
03

-- 23 of 33 --

PANDA
This study uses the "plain CT+AI" method to give us the first
large-scale screening method for early pancreatic cancer.
The top international medical journal "Nature Medicine"
published a paper introducing the results achieved by Dharma
Academy (Hupan Labåoratory) and more than ten medical
institutions at home and abroad - PANDA. Artificial intelligence
is used in pancreatic cancer screening for asymptomatic
people in physical examination centers, hospitals, etc.

-- 24 of 33 --

About pancreatic
cancer.
Pancreatic cancer is known as the "king of cancers",
with an average 5-year survival rate of less than 10%.
80% of pancreatic cancers are already at an
advanced stage once discovered and are difficult to
cure. Today, pancreatic cancer has become a
malignant tumor with the lowest survival rate in China
and even the world.Also, cats use their whiskers as
feelers to determine if a space is too small to
squeeze through.

-- 25 of 33 --

About pancreatic
cancer.
Currently, due to the hidden location of pancreatic
cancer and no obvious features in plain CT images,
clinical guidelines lack effective screening methods.
The contrast of plain CT images commonly used in
physical examination centers and hospitals is low,
making it difficult to identify early pancreatic lesions.

-- 26 of 33 --

PANDA
In view of the characteristics of pancreatic cancer, such as
hidden location and no obvious representation in plain CT
images, the research team built a unique deep learning
framework. The detection model PANDA can amplify and
identify the subtle features of lesions in plain CT images that
are difficult to identify with the naked eye. Achieving efficient
and safe early detection of pancreatic cancer also solves the
problem of high false positives with traditional screening
methods.

-- 27 of 33 --

PANDA
They constructed the largest pancreatic tumor CT
training set to date, including 3208 real patients.
Finally, it passed multi-center verification in more
than ten hospitals around the world, and the
verification results were very good. The accuracy
rate of detecting the presence of pancreatic
lesions was 92.9%, and the accuracy rate of
judging the absence of disease was 99.9%.

-- 28 of 33 --

PANDA
● The PANDA model underwent large-scale multi-center validation in more than ten top medical
institutions and showed stable generalization performance. In addition, through experiments in physical
examinations, emergency rooms, outpatient clinics, and hospitalizations at the Shanghai Institute of
Pancreatic Disease, 31 cases of clinically missed lesions were discovered among more than 20,000
real-world consecutive patients using only the simplest plain CT scan. So far, Two cases of early-stage
pancreatic cancer have been cured through surgery.
● Currently, the results of this research are open to doctors and researchers around the world. The
PANDA model has been called more than 500,000 times in hospitals, physical examinations and other
scenarios, with only one false positive occurring every 1,000 times.
Paper link ：https://www.nature.com/articles/s41591-023-02640-w
Open link：https://g.alicdn.com/medicalengineering/d3viewer/0.0.87/index.html#/panda

-- 29 of 33 --

PANDA
The reliability of the "plain CT+AI" cancer screening technology path has been clinically confirmed. DAMO
Academy's medical AI team is teaming up with many of the world's top medical institutions to use AI
technology to explore new low-cost and efficient multi-cancer screening methods, hoping to detect
multiple early-stage cancers with a single CT scan. A series of progress has been made in seven high-
incidence cancers, including pancreatic cancer, esophageal cancer, lung cancer, breast cancer, liver cancer,
gastric cancer, and colorectal cancer.

-- 30 of 33 --

AI + Medical
At present, the development of overseas "AI + medical " is relatively mature, and products such as AI
imaging, diagnosis, pharmaceuticals, management, and robots have been launched. Europe, the United
States and other overseas countries are relatively leading in the research and development of “AI + medical”
products. Judging from the current overseas product results, AI has achieved certain results in many fields
such as auxiliary diagnosis, drug development, data management, and clinical decision-making. Domestic
"AI + medical " is also developing very rapidly.
"AI + medical " is still in a relatively early stage in terms of smart medical records, new drug research and
development, and auxiliary diagnosis and treatment. It is expected to be further expanded with the help of
large models.

-- 31 of 33 --

References
● https://g.alicdn.com/medical-engineering/d3viewer/0.0.87/index.html#/viewer?pandadata=55
● https://www.nature.com/articles/s41591-023-02640-w
● https://g.alicdn.com/medical-engineering/d3viewer/0.0.87/index.html#/panda
● https://ai.google/static/documents/palm2techreport.pdf
● https://www.zhihu.com/question/612047594/answer/3118559705

-- 32 of 33 --

Thank you!
Do you have any questions?

-- 33 of 33 --

