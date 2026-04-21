# X to xcancel Redirector

A tiny browser extension that redirects `x.com` and `twitter.com` links to the same path on `xcancel.com`.

For example:

```text
https://x.com/user/status/123
```

becomes:

```text
https://xcancel.com/user/status/123
```

## Chrome

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Choose Load unpacked.
4. Select this repository folder.

The root `manifest.json` is the Chrome Manifest V3 extension.

This extension does not declare a browser action, so it should not add its own toolbar button.

## Safari

Safari extensions must be wrapped in a signed Apple app. This repo includes a generated Xcode wrapper in `safari-xcode`, plus the portable Safari WebExtension source in `safari`.

Open `safari-xcode/X to xcancel Redirector/X to xcancel Redirector.xcodeproj` in Xcode, select the `X to xcancel Redirector` project, and set your own bundle identifier prefix and Apple team for both the app target and the extension target.

Use matching identifiers such as:

- app: `com.yourname.xredirect`
- extension: `com.yourname.xredirect.Extension`

The extension does not declare a Safari toolbar action. It still appears in Safari's extension settings, but it should not add a dedicated toolbar button.

### macOS

1. Choose the `X to xcancel Redirector (macOS)` scheme.
2. Choose your Apple ID team for both macOS targets under Signing & Capabilities.
3. Product > Clean Build Folder.
4. Product > Run.
5. Open Safari Settings > Extensions and enable the extension.

A personal Apple ID team is enough for local macOS use.

### iOS and iPadOS

1. Choose the `X to xcancel Redirector (iOS)` scheme.
2. Choose your Apple ID team for both iOS targets under Signing & Capabilities.
3. Product > Clean Build Folder.
4. Pick an iPhone/iPad simulator or a connected device, then Product > Run.
5. On the simulator or device, open the container app once if needed.
6. Enable the extension in either:
   - Settings > Apps > Safari > Extensions, or
   - Safari > menu button > Extensions
7. Allow it for `x.com` and `twitter.com` if Safari asks.

According to Apple's Safari Web Extensions docs, you can test in the iOS simulator without joining the Apple Developer Program, but testing on a physical iPhone or iPad requires Apple Developer Program membership.

If Xcode complains that no iPhone simulator runtimes are available, install one in Xcode's platform/components settings and try the iOS scheme again.

If you want to regenerate the Safari wrapper from source:

```sh
xcrun safari-web-extension-converter ./safari --app-name "X to xcancel Redirector" --copy-resources
```

For an iOS-only wrapper, use:

```sh
xcrun safari-web-extension-converter ./safari --app-name "X to xcancel Redirector" --ios-only --copy-resources
```

## Development

The redirect logic lives in `background.js`. The Safari copy is in `safari/background.js` and is also copied into the Xcode wrapper under `safari-xcode/.../Resources/background.js`.

If you edit the redirect logic, keep those copies in sync before building Safari.
