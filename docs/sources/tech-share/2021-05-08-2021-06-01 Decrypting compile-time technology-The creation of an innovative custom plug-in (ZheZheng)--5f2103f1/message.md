# 2021-06-01 Decrypting compile-time technology-The creation of an innovative custom plug-in (ZheZheng)

- Message ID: reply-chain-summary-1620465839498
- Author: Zhe Zheng
- Posted: 2021-05-08T09:23:59.498Z
- Presentation sources: 0

## Links

- [Compile-time technology_ZZ](https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/General/TechShare/2021-06-01%20Decrypting%20compile-time%20technology-Innovative%20creation%20of%20custom%20plug-ins%20(ZheZheng)?xsdata=MDN8MDF8fGU2MGRmZTQ5NTcxMTQ3ODU4MTYwOTUyZDIxNTA5YTcxfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDF8MHwzMTU1Mzc4OTc1OTk5OTk5OTk5fEdvb2R8VkdWaGJYTlRaV04xY21sMGVWTmxjblpwWTJWOGV5SldJam9pTUM0d0xqQXdNREFpTENKUUlqb2lJaXdpUVU0aU9pSWlMQ0pYVkNJNk1USjk%3D&sdata=eitxS0J1T3FpdDBDWHkrWDRPemJyeUt0bEJXMnFZdXZLNGpQTCtnQmV6az0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com)

## Attachments


## Raw Message

2021-06-01 Decrypting compile-time technology-The creation of an innovative custom plug-in (ZheZheng)
Language
This presentation will be in Chinese.
Description: (some intro about this topic)
The compile-time technique is based on adding certain behavioral codes that we customize during the compilation of the project.
The principles of most well-known frameworks are based on compile-time techniques. Such as Meituan Hotfix, Google Hint Dependency Injection Library, Google Jetpack, EventBus, or other famous libraries.
I will introduce the process of building an Android project and thus introduce the idea of compile-time techniques.
I will also introduce my custom compile-time plugin: AGETinyImagePlugin.
AGETinyImagePlugin purpose:
Development phase check for unreasonable big pictures
Memory Optimization
Liberating productivity
Reduced the invasive of codes
AGETinyImagePlugin principle:
Image memory analysis
Groovy: Plugin intervention project packaging process
Javassist: Hook system source bytecode and insert code
Publish to Maven local repository or Jcenter remote repository(optional)
Outline:
The process of compiling .apk files
Introduction of related concepts
Understanding compile-time technology
The difference from the solution of Byte Dance. Innovative implementation of unreasonable large images detection plugin-in framework
Issue link: https://github.com/Esri-DevCenter-Beijing/techshare/issues/124
PPT file link: Compile-time technology_ZZ
