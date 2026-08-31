# 2025-02-25 GitHub Copilot - Integrate into your development process - Presentation Text

- Message ID: reply-chain-summary-1735289063944
- Author: Chengfang Dong
- Posted: 2024-12-27T08:44:23.944Z
- Source files: 1

## SharePoint: GitHub-Copilot-Chengfang-0224-2025.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/GitHub-Copilot-Chengfang-0224-2025.pptx?d=w19e4a5b180f4403784c1c9f81bc649dd&csf=1&web=1&e=S6YilB&isSPOFile=1&xsdata=MDV8MDJ8fDgxNDAxY2Q0NGFmZjQyMzc1NjM1MDhkZDU1NDM1NTYxfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg3NjA0Njk4NDAwOTA2Nzd8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UY3pOVEk0T1RBMk16azBOQT09fGQzZjM3ZDE5YzQ0MzQ3ZWI1NjM1MDhkZDU1NDM1NTYxfGQ3OWI2OGMzYTc5ZTRjYmViM2FjMmUyNjYxNTY5MDFh&sdata=d3JnR01XZERzQkdrL1pSSy8rYXN3Qm8yNUtaRVJiVFNDZTVsV3ZZbXNGUT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\GitHub-Copilot-Chengfang-0224-2025.pdf

-- 1 of 29 --

Replacing my Right Hand with AI
• Breaking my hand forced me to write all my code with AI
for 2 months
• A combination of voice-to-text and Claude
• “Thumbs Up” to coding with AI
Erik Schluntz - from Anthropic
Original link: Replacing my Right Hand with AI - Erik Schluntz
The GPS Visualization web app that Claude AI
created for us in a single prompt.
Read this for me: 100 pages of datasheets and
user manuals…
A remote control robot built with claude

-- 2 of 29 --

GitHub Copilot
- Integrate into your development process

-- 3 of 29 --

Agenda
Introduction
Integrate into your development process
Best practices
Conclusion
References

-- 4 of 29 --

Introduction

-- 5 of 29 --

• GitHub Copilot is an AI coding assistant that helps you write
code faster and with less effort, allowing you to focus more
energy on problem solving and collaboration.
• GitHub Copilot has been proven to increase developer
productivity and accelerate the pace of software development.
• It’s like navigation system for taxi driver.
What is GitHub Copilot

-- 6 of 29 --

• Copilot in IDE: Visual Studio Code, Visual Studio, JetBrains IDES,
Vim/Neovim, Xcode, Azure Data studio …
• Chat in GitHub: Talk to your repositories on GitHub.com
• Copilot in Windows Terminal:
You can use Copilot in Windows Terminal to get suggestions and
explanations for the command line
How to use GitHub Copilot

-- 7 of 29 --

Introducing Copilot Edits
Introducing Copilot Edits
• GitHub Copilot Edits is a new feature in VS
Code that merges the conversational aspect of
Chat with the inline editing of Inline Chat.
• Designed for iteration across multiple files
using natural language.
• The Working Set concept gives users control
over which files to edit.

-- 8 of 29 --

Introducing Copilot Edits
Introducing Copilot Edits
• Edit mode: In edit mode, you select which files to edit
and provide the relevant context and prompt. Copilot will
suggest code edits based on your prompt.
• Agent mode: In agent mode, Copilot Edits operates in
a more autonomous and dynamic manner to achieve the
desired outcome.

-- 9 of 29 --

Integrate into
your development
process

-- 10 of 29 --

Jumpstart your project
• Generate a new VS Code workspace.
• Scaffold a new Jupyter notebook by using natural language.
GitHub Copilot in VS Code

-- 11 of 29 --

Code completion
• Completing code snippets, variable names, and functions as you write them.
• Generating repetitive code.
• Generating code from inline comments in natural language.
• Fix errors.
AI-powered code completions with GitHub Copilot

-- 12 of 29 --

Documenting/Explain legacy code
Working with legacy code can be challenging
for developers:
• Complex
• Not well documented
Prompt 1: Document this code
Prompt 2: I'm a Python developer. Help me better understand
this code. Please provide analogies.

-- 13 of 29 --

Refactoring code
• Improving code readability and maintainability
• Performance optimization
• Implement a design pattern
• Decoupling data access code from business logic
• Decoupling business logic from UI components
Improving code readability and maintainability - GitHub Enterprise Cloud Docs

-- 14 of 29 --

Refactoring code - Improving code readability and maintainability
def determine_access(user_role, has_permission, is_active):
if user_role == "admin":
if has_permission:
if is_active:
return "Active admin account with full access."
else:
return "Inactive admin account."
else:
return "Admin account lacks necessary permissions."
else:
return "Access denied."
print(determine_access("admin", True, True))
print(determine_access("admin", True, False))
print(determine_access("admin", False, True))
print(determine_access("user", True, True))

-- 15 of 29 --

Refactoring code - Performance optimization
import time
def is_prime(n):
if n <= 1:
return False
for i in range(2, n):
if n % i == 0:
return False
return True
def every_1000th_prime():
primes = []
num = 2
while len(primes) < 10000:
if is_prime(num):
primes.append(num)
num += 1
return [primes[i] for i in range(999, 10000, 1000)]
if __name__ == "__main__":
start_time = time.time()
primes = every_1000th_prime()
for prime in primes:
print(prime)
end_time = time.time()
elapsed_time = end_time - start_time
print(f"Time taken: {elapsed_time:.10f} seconds")

-- 16 of 29 --

Refactoring code - Implement a design pattern
class Dog:
def speak(self):
return "Woof!"
class Cat:
def speak(self):
return "Meow!"
# Creating objects directly
dog = Dog()
cat = Cat()

-- 17 of 29 --

Generate UML
1. Based on the current code.
2. Iterate on complex
diagrams.
3. Export diagram.
microsoft/vscode-mermAId: Exploration into Copilot Chat-powered Diagram Generation

-- 18 of 29 --

Create unit test
• Copilot Chat can help with
generating unit tests for a function.
• A good suite of unit tests is critical
to the success of any project.
Example prompt: /tests Generate unit tests for this function.
Validate both success and failure, and include edge cases.

-- 19 of 29 --

Code review
Copilot code review supports two types of review:
• Review selection: Highlight code and ask for an initial review (Visual Studio
Code only)
• Review changes: Request a deeper review of all your changes (GitHub website
and Visual Studio Code)

-- 20 of 29 --

Create pull request summary
You can generate a summary in the following places:
• In the description of a new pull request you're creating.
• In the description of an existing pull request, by editing the opening comment.
• In a comment on the main timeline of a pull request.

-- 21 of 29 --

Integrate into your development process

-- 22 of 29 --

Best practices

-- 23 of 29 --

Understand Copilot's strengths and weaknesses
❖ Some of the things Copilot does best include:
o Writing tests and repetitive code
o Debugging and correcting syntax
o Explaining and commenting code
o Generating regular expressions
❖ Copilot is not designed to:
o Respond to prompts unrelated to coding and technology
o Replace your expertise and skills. Remember that you are in charge, and Copilot is a powerful tool at your service.
Best practices for using GitHub Copilot - GitHub Docs

-- 24 of 29 --

Create thoughtful prompts
❖ A few quick tips:
o Break down complex tasks
o Be specific about your requirements
o Provide examples of things like input data, outputs, and implementations
o Follow good coding practices
Best practices for using GitHub Copilot - GitHub Docs
Write a function that finds all dates in a string and returns them in an
array. Dates can be formatted like:
05/ 02/24
05/ 02/202 4
5/2 /24
5/2 /2024
05-02-24
05-02-202 4
5-2-24
5-2-202 4
Example:
findDates("I have a dentist appointment on 11/14/2023 and book club on 12-1-
23")
Ret urns: ["11/1 4/2023 ", "12-1-23" ]

-- 25 of 29 --

Check Copilot’s work
❖ A few quick tips:
o Understand suggested code before you implement it
o Review Copilot's suggestions carefully
o Use automated tests and tooling to check Copilot's work
Best practices for using GitHub Copilot - GitHub Docs

-- 26 of 29 --

Conclusion
❖ We’ll spend much more of our time thinking about what to build, and much less on the repetitive “how” of
building it.
❖ We will finally reach our dream of dealing only with the “inherent complexity” of the problem, not the
“incidental complexity” of the system’s implementation.

-- 27 of 29 --

References
• https://docs.github.com/en/copilot/quickstart
• https://code.visualstudio.com/docs/copilot/copilot-edits
• https://docs.github.com/en/copilot/using-github-copilot/best-practices-for-using-github-copilot
• https://erikschluntz.com/software/2024/07/30/code-with-ai.html

-- 28 of 29 --

Thank you

-- 29 of 29 --

