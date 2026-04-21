# Safari version

This folder is a Safari-friendly duplicate of the Chrome extension source. It uses a Manifest V2 background script because Safari's converter supports that shape well for simple WebExtensions.

To generate the Safari app extension wrapper:

```sh
xcrun safari-web-extension-converter ./safari --app-name "X to xcancel Redirector" --copy-resources
```

Then open the generated Xcode project, choose your personal team/signing identity for the app and extension targets, build and run it, and enable the extension in Safari. The app bundle identifier and extension bundle identifier must use the same prefix, for example `com.example.xredirect` and `com.example.xredirect.Extension`.

For an iOS-only wrapper:

```sh
xcrun safari-web-extension-converter ./safari --app-name "X to xcancel Redirector" --ios-only --copy-resources
```

If `xcrun safari-web-extension-converter` reports that Xcode first launch has not completed, run:

```sh
xcodebuild -runFirstLaunch
```

After enabling the extension, visits to `x.com` and `twitter.com` URLs should redirect to the equivalent `xcancel.com` URL.
