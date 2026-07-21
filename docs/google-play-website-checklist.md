# Google Play Website Consistency Checklist

Complete this checklist against the exact Android artifact submitted for review. The website must never be used to describe a future build.

## Identity and public URLs

- [ ] App name is exactly `Pixopixo` in the website, App, and Play listing.
- [ ] Legal developer name in `src/config/site.ts` exactly matches the Play developer profile.
- [ ] Privacy policy URL: `https://pixopixo.com/privacy`.
- [ ] Account deletion URL: `https://pixopixo.com/delete-account`.
- [ ] Support URL: `https://pixopixo.com/support`.
- [ ] Support email is verified and monitored.
- [ ] Privacy email is verified and monitored.
- [ ] Abuse / content-report email is verified and monitored.
- [ ] Production URLs are public, do not require login, are not geofenced, are normal HTML pages rather than PDFs, and return HTTP 200.
- [ ] All legal-page body text remains readable with JavaScript disabled.

## App, policy, and listing consistency

- [ ] Data Safety answers match the privacy policy and every first- and third-party SDK in the released build.
- [ ] Store description and website list only features present in the review build.
- [ ] The App contains a clearly discoverable Privacy Policy entry.
- [ ] The App explains sensitive or unexpected data use in context before requesting permission or consent.
- [ ] Permissions are requested only when the user starts the feature that requires them.
- [ ] AndroidManifest contains no unused, legacy, or SDK-added permissions.
- [ ] If accounts can be created, deletion is available both inside the App and on the public website.
- [ ] Deletion covers the account and associated user data, with specific lawful retention exceptions disclosed.
- [ ] Subscription cancellation and account deletion are explained as separate actions.
- [ ] The minimum age on the website and Terms matches Play Console target-audience settings.

## UGC and AI safety

- [ ] Before upload or creation of UGC, users accept the Terms and Community Guidelines.
- [ ] If content is public or shared with other users, in-App content and user reporting are implemented and easy to find.
- [ ] If required by the UGC experience, in-App user blocking is implemented and clearly labeled.
- [ ] Report handling and moderation operations exist; the website email is not the only safety control for public UGC.
- [ ] AI model providers, submitted data, purposes, storage, moderation, and retention are accurately disclosed.
- [ ] Generative-AI features include the in-App reporting or flagging controls required for their experience.

## Final release verification

- [ ] Run `npm run check:required` with no unresolved values.
- [ ] Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` successfully.
- [ ] Test `/`, `/privacy`, `/terms`, `/community-guidelines`, `/support`, `/delete-account`, and a missing URL on 360, 390, 768, 1280, and 1440 px viewports.
- [ ] Test every Footer link and every email link.
- [ ] Test the Google Play link points to the correct package and production listing.
- [ ] Verify Search Console ownership and request website association from Play Console.

## Important limitation

The website privacy policy does not replace the App’s in-context permission explanation, prominent disclosure, consent flow, Data Safety declaration, account deletion UI, UGC reporting, user blocking, or content-moderation operations.

Official references:

- [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311)
- [App account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111)
- [User-generated content policy](https://support.google.com/googleplay/android-developer/answer/9876937)
