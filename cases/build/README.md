# Test the page that will ship

[Read the manifest](../../lessons/packages.md) · [Case library](../README.md)

Copy this entire folder into a fresh directory outside the course. Open a terminal in that copy. It should contain [package.json](package.json), [hours.json](hours.json), and the [label package](label/index.mjs). Use Node.js 22 or later and npm 10 or later. No account or remote dependency is required.

Read the two scripts in the manifest first. The install below replaces any existing `node_modules` in the practice folder. It uses the lockfile, stays offline and skips installation scripts. The next two commands explicitly run the project's build and test.

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run build
npm test
```

Open `dist/index.html`. Expect **Pick up before 5 pm**. The generated page is the only file a visitor needs.

1. Edit `hours.json` in the copy. Replace 17 with 16 and save. Keep the expectation in [check.mjs](check.mjs) at 5 pm.
2. Run `npm test` again. It should pass. Reload the page. Which time do you see?
3. Run `npm run build` and then `npm test`. Expect a failing test. Reload the page. It now says **4 pm**.
4. Restore 17, rebuild and retest. You can also start again with a clean copy.

We observed a pass, another pass, a failure and a final pass on Node.js 26.12.0 with npm 11.20.0. The test checks the text in an HTML file. It cannot prove the host deployed that file or that someone confirmed the actual closing time.

If the install fails, check the working folder, npm version and permission to create a local directory link. The package here is supplied in the folder. Don't replace it with a similarly named download.

[npm clean install](https://docs.npmjs.com/cli/v11/commands/npm-ci/)
