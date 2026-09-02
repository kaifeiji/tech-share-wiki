# 2022-11-01 Tauri - Presentation Text

- Message ID: reply-chain-summary-1664472062660
- Author: Bolan Chen
- Posted: 2022-09-29T17:21:02.660Z
- Source files: 1

## SharePoint: 10-2012 Tauri-BolanChen.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/11-01-2022%20Tauri%20-%20BolanChen/10-2012%20Tauri-BolanChen.pptx?d=wfc128508f0374ab790e197434d98591c&csf=1&web=1&e=xeqU8G
- Local source: data\teams\files\10-2012 Tauri-BolanChen.pdf

Tauri
Bolan Chen
Nov 1th
Build smaller, faster, and more secure desktop applications with a web frontend.

-- 1 of 24 --

Outline
• What is Tauri?
• The Architecture of Tauri
• The characteristics of Tauri
• Tauri vs Electron and Flutter
• How to use Tauri
• The communication of Tauri

-- 2 of 24 --

What is Tauri?
Tauri is a framework for building tiny, blazingly fast binaries for all major desktop platforms.
Developers can integrate any front-end framework that compiles to HTML, JS and CSS for
building their user interface. The backend of the application is a rust-sourced binary with an
API that the front-end can interact with.

-- 3 of 24 --

Tauri's Architecture
= Rust	Tauri + Web
System Communication UI building
React | Vue | JS | TS …

-- 4 of 24 --

Tauri's Architecture

-- 5 of 24 --

The characteristics of Tauri
Faster Smaller More secure

-- 6 of 24 --

Faster
• The Tauri framework is implemented by the Rust language, and the backend of the Tauri application
is also written in Rust. Rust is a general-purpose, compiled systems programming language
developed by Mozilla.
• The performance of Rust is comparable to that of C/C++, and it is a system programming language,
so it has a great advantage in performance compared to Electron, which uses Node as the backend.

-- 7 of 24 --

Smaller
WRY | Tao：Webview Render Library
• The user interface in Tauri apps currently leverages tao as a window handling library on macOS
and Windows, and gtk on Linux via the Tauri-team incubated and maintained WRY, which creates a
unified interface to the system webview (and other goodies like Menu and Taskbar), leveraging
WebKit on macOS, WebView2 on Windows and WebKitGTK on Linux.WRY is a Webview
ramework encapsulated by Tauri. It encapsulates the implementation of the system
• Since Tauri's backend is based on Rust, there is no need to build node in the program, so this
makes the application smaller

-- 8 of 24 --

More secure
Rust's design principles are "safe, concurrent, practical", and it focuses more on
performance and safety than C++. Rust is known for its advanced safe concurrency
capabilities. Rust's syntax is similar to C++, but it provides faster speed and memory safety
without the use of a garbage collector. These features of Rust ensure that Tauri applications
are more secure than others.

-- 9 of 24 --

Electron

-- 10 of 24 --

Tauri
Electron
Rust
Node
Backend Frontend
WRY Tao
Chromium
Tauri VS Electron

-- 11 of 24 --

Tauri VS Electron
Performance comparison

-- 12 of 24 --

Flutter

-- 13 of 24 --

Tauri
Android
IOS
MacOS
Windows
Linux
Android
IOS
Flutter
Tauri VS Flutter

-- 14 of 24 --

Tauri VS Flutter
• Tauri has more advantages in developing desktop
• Flutter has more advantages in developing mobile applications
• Flutter is more mature, Tauri is still relatively young
• Tauri is backed by the front-end ecosystem and uses the safest system-level programming
language Rust, so the prospect is more worth looking forward to

-- 15 of 24 --

How to use Tauri
• Basic Environment

-- 16 of 24 --

How to use Tauri
Install Tauri CLI Init App Start

-- 17 of 24 --

Communication
1. Calling Rust from the frontend
Tauri provides a simple yet powerful
command system for calling Rust
functions from your web app.
Commands can accept arguments
and return values. They can also
return errors and be async.
Frontend
Backtend

-- 18 of 24 --

Communication
2. Events
The Tauri event system is a multi-producer
multi-consumer communication primitive
that allows message passing between
the frontend and the backend. It is
analogous to the command system, but
payload type check must be written on
the event handler and it simplifies
communication from the backend to the
frontend, working like a channel.
Listen
Emit

-- 19 of 24 --

Demo

-- 20 of 24 --

Shortcoming
• The compatibility problem of webview is also a pain point that needs to be solved. After all,
some old computers do not have webview, so if Tauri applications want to run on platforms
with lower versions such as Windows 7/8, you need to install the runtime of Webview2
separately. Do more compatibility work.
• Requires proficiency in Tauri
• Tauri is still relatively young, not stable enough, and not fully functional.
• IOS and Android application development is not currently supported

-- 21 of 24 --

References
• https://blog.jim-nielsen.com/2022/inspecting-web-views-in-macos/
• https://blog.devgenius.io/microsoft-is-finally-ditching-electron-9e081757f9db
• https://code.visualstudio.com/blogs/2021/09/29/bracket-pair-colorization
• https://tauri.app
• https://zh.wikipedia.org/zh-cn/Rust
• https://en.wikipedia.org/wiki/Brownfield_(software_development)

-- 22 of 24 --

Thanks

-- 23 of 24 --

-- 24 of 24 --

