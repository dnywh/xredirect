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

Safari extensions must be wrapped in a signed macOS app. This repo includes a generated Xcode wrapper in `safari-xcode`, plus the portable Safari WebExtension source in `safari`.

To use the included wrapper:

1. Open `safari-xcode/X to xcancel Redirector/X to xcancel Redirector.xcodeproj` in Xcode.
2. Select the `X to xcancel Redirector` project.
3. For both targets, choose your Apple ID team under Signing & Capabilities.
4. If Xcode asks, change the app bundle identifier to one you own, such as `com.yourname.xredirect`.
5. Set the extension bundle identifier to the same prefix with `.Extension` appended, such as `com.yourname.xredirect.Extension`.
6. Product > Clean Build Folder.
7. Product > Run.
8. Open Safari Settings > Extensions and enable the extension.

The extension does not declare a Safari toolbar action. It still appears in Safari's extension settings, but it should not add a dedicated toolbar button.

A paid Apple Developer Program membership is not required for local use. A personal Apple ID team works for building and running it locally. Publishing to the App Store requires an Apple Developer Program membership.

If you want to regenerate the Safari wrapper from source:

```sh
xcrun safari-web-extension-converter ./safari --app-name "X to xcancel Redirector" --macos-only --copy-resources
```

## Development

The redirect logic lives in `background.js`. The Safari copy is in `safari/background.js` and is also copied into the Xcode wrapper under `safari-xcode/.../Resources/background.js`.

If you edit the redirect logic, keep those copies in sync before building Safari.
