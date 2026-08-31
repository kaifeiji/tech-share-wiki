# 2022-08-02 Ionic Portals - Presentation Text

- Message ID: reply-chain-summary-1656559399343
- Author: Wanbing Yang
- Posted: 2022-06-30T03:23:19.343Z
- Source files: 1

## SharePoint: Ionic Portals.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/08-09-2022%20Ionic%20Portals%20-%20Wanbing/Ionic%20Portals.pptx?d=wdb50d2ebcca243f88ede20c85059ba2a&csf=1&web=1&e=20WUmK
- Local source: data\teams\files\Ionic Portals.pdf

Ionic Portals
Wanbing

-- 1 of 25 --

Content
• What is Ionic Portals?
• Demo
• Communication between Native and Web
• Live updates
• Closing Thoughts
• References

-- 2 of 25 --

What is Ionic and Capacitor?
• Ionic
• A mobile app development platform; it empowers professional developers
and teams to build, secure, and deliver enterprise-grade apps in less time.
• Products / tools / services:
• Ionic Framework
• Ionic Capacitor
• Ionic Portals
• Appflow
• Ionic CLI
• Stencil.js
• Capacitor Plugins
• Ionicons

-- 3 of 25 --

What is Ionic and Capacitor?
• Capacitor
• As an alternative to Cordova.
• A cross-platform native runtime for Web Native apps.
• Takes and packages web app up to run on iOS, Android, and PWA with access
to native platform features and OS-level controls.
• Acts as the runtime facilitating communication between the web app and the
underlying OS.

-- 4 of 25 --

What is Ionic and Capacitor?
• Capacitor
CapacitorWebView
Web App
- HTML, JS, CSS
- React/Vue/ng/etc.
Native
Bridge
Capacitor
JS API
Runtime
Core Plugins 3rd Party Plugins Custom Native
Code(APIs, UI, etc.)
iOS / Android / Web

-- 5 of 25 --

What is Ionic Portals?

-- 6 of 25 --

Micro Frontends for Mobile

-- 7 of 25 --

What is Ionic Portals
App Hardware API
Device OS
Native apps
Bridge Hardware API
Device OS
Web View
App
Ionic apps

-- 8 of 25 --

What is Ionic Portals
• A supercharged native WebView component
for iOS and Android.
• Support adding web-based experiences to
native mobile apps.
• Be free to use in non-production environments.
• Not free for businesses with more than USD $1 million in annual
revenue.

-- 9 of 25 --

What is Ionic Portals
• Benefits
• Extend native apps with web content, without needing to port web assets to
native for specific screens and experiences.
• Enable native and web teams to better collaborate, and bring new or existing
web experiences to mobile.
• Safely control access to native features and data via the Capacitor bridge.

-- 10 of 25 --

Demo

-- 11 of 25 --

Demo
• An simple E-commerce demo application.

-- 12 of 25 --

Demo
• Project structure
web
build
public
src
…
android
app
gradle
build.gradle
…
ios
App
Podfile
App.xcodeproj
…
Sub repos
File system
portals-ecommerce-demo	Root folder

-- 13 of 25 --

Communication between Native and Web

-- 14 of 25 --

Communication between Native and Web
• PortalsPlugin
• Custom Capacitor Plugin
Web -> Native
Native -> Web

-- 15 of 25 --

Communication between Native and Web
• PortalsPlugin
• Takes advantage of the Capacitor Plugin system.
• Performs small UI tasks or passing short messages.
• Be more appealing to small teams or solo developers.
• Initial Context: Native --> Web
• Pub/Sub: Native <--> Web

-- 16 of 25 --

Communication between Native and Web
• Custom Capacitor Plugin
• For larger teams or developers to share functionality between multiple
portals
• Native <--> Web

-- 17 of 25 --

Live updates

-- 18 of 25 --

Live updates
• Ship live app updates, critical bug fixes, content changes, beta features,
and more at the speed of development.
Appflow

-- 19 of 25 --

Live updates

-- 20 of 25 --

Live updates
• What to update
• Works with all web assets
• For speed, only delivers changed files
• No native or plugin changes
• Fully compliant with Apple and Android
requirements.

-- 21 of 25 --

Live updates
• Steps
• Separate out web experiences and commit to Repos.
• Drop the Portals and Live Updates libraries into native app.
• Create Portals within the native app to embed/expose web app to integrate
with web experiences.
• Choose the web experiences you want to integrate with.
• Configure live updates of Portals and open them.
• Set up Channel Destination and perform Web Build.
• Deploy build result to the Channel.
• Reload and test.

-- 22 of 25 --

Closing Thoughts
• Try to build our mobile apps in a similar way to Ionic Portals
technology.
• Wrap common GIS business to Capacitor Plugins, like
@capacitor/google-maps.
• Workflow of live updates is worth learning in our Spark
development.

-- 23 of 25 --

References
• https://ionic.io/portals
• https://www.youtube.com/watch?v=G9A9EI64Wig
• https://ionicframework.com/blog/announcing-ionic-portals/
• https://ionicframework.com/blog/ionic-portals-web-view/
• https://capacitorjs.com/
• https://ionicframework.com/docs/developing/android
• https://ionic.io/docs/appflow/deploy/api
• https://ionic.io/docs/portals/how-to/sync-with-live-updates
• https://ionic.io/docs/portals/examples/ecommerce-app
• https://dashboard.ionicframework.com

-- 24 of 25 --

Thank You!
Q&A

-- 25 of 25 --

