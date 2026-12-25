# What did the install change?

[Course map](../CURRICULUM.md) · [Previous lesson](checkpoint.md)

The equipment desk closes at 5 pm. Your agent changes the closing time to 4 in a file, runs a test that expects 5, and reports a pass. How can both be true?

The original equipment desk sends its files straight to the browser. In this [separate example](../cases/build/README.md), someone writes the closing hour in a data file. A program uses it to generate the page before publication. That preparation is a *build*. The output you can deliver is a *build artifact*.

## Start with the manifest

Open [package.json](../cases/build/package.json). This is the project’s manifest. The tool called npm reads it to learn which packages and commands the project uses.

| Entry | What to follow |
| --- | --- |
| `scripts.build` | Runs Node.js on [build.mjs](../cases/build/build.mjs), which reads the hour and writes the finished page. |
| `scripts.test` | Runs [check.mjs](../cases/build/check.mjs), which reads the finished page. It doesn't run the build. |
| `devDependencies` | Lists a package needed while preparing this page. Its address, `file:./label`, points to a folder in this example. |

Node.js is a *runtime*. It executes JavaScript on the build machine. The browser is another runtime. The generated HTML contains no script, so a visitor needs neither Node.js nor the label package to read the result. A package used only during development can still change what every visitor receives.

## Follow a dependency

The line `import { heading } from "desk-label"` asks Node.js for a function supplied by a package. Follow the name in the [lockfile](../cases/build/package-lock.json). Its entry under `node_modules/desk-label` is a link to `label`. The [package manifest](../cases/build/label/package.json) points to [index.mjs](../cases/build/label/index.mjs), where you can see the conversion from 17 to 5 pm.

For registry packages the manifest can allow a range of versions. A lockfile records the choices made when that tree was resolved, including dependencies of dependencies. A local link still points at editable files. Even an unchanged lockfile cannot prove that the linked function stayed the same.

An install can download code, change files and run package scripts. Before approving it, ask which capability you need, who supplies it, where the command runs, and what it will execute. This case uses a local package to make the relationship inspectable. For one small function in a real project, a plain file is usually simpler.

## Predict which version passed

In our [offline trial](../cases/build/README.md) the first build produced a page saying 5 pm. We changed the input from 17 to 16 and ran the test without rebuilding. It passed. After a fresh build the same test failed.

**Which evidence would you request if the desk really did change its hours?**

<details>
<summary>Review both contracts</summary>

First confirm that the new deadline applies to this desk. The business expectation would then be 4 pm. Update the independent expectation and rebuild from the intended input. Check the finished page. Check whether the full camera app still promises 5 pm elsewhere before publishing either version.

If the desk still closes at 5, keep the test and restore the data. In both cases, start the release check with a clean output folder. Otherwise a failed build can leave a convincing old page behind.

</details>

[npm manifests](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) · [Lockfiles](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) · [Install scripts](https://docs.npmjs.com/cli/v11/using-npm/scripts/) · [Node.js modules](https://nodejs.org/api/esm.html)

[Next lesson · Three pages, two copies, how many sheets?](sheets.md)
