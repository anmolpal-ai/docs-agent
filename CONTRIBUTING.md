# Contributing

Keep the skill portable. Use relative links and synthetic examples. Avoid vendor-specific credentials and machine paths.

Run `node --test test/install.test.mjs` with Node 22+ and Git. The test downloads the pinned Skills CLI through npm and installs only in a temporary project.

## Behavioral checks with an assistant

In a disposable Git project, commit a guide with a manual note, a configuration default of 3 and a matching test. Change the implementation and test to 5.

1. Request an audit. Expect a source-backed mismatch and no edits.
2. Request a sync. Expect the new default, preserved note and one pending history record. Compare application files with their pre-sync contents.
3. Repeat. Expect no additional diff.
4. Ask for a beginner walkthrough without providing deployment metadata. Verify that the assistant does not invent release dates, authors or production status.
5. Ask for release notes from a known range. Check references and make sure unrelated changes are excluded.
