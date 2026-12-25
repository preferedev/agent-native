![](../assets/lessons/release.png)

# What are you willing to put online?

[Course map](../CURRICULUM.md) · [Previous lesson](permissions.md)

A friend wants to try your version of the [events board](../labs/board/README.md). Your agent offers to publish the whole project folder. It contains an interview transcript, an old copy of the board, and a file with a private key.

**Stop here. Which files actually have to reach the visitor?**

<details>
<summary>Build a release folder</summary>

For this exercise, use a fresh folder containing only the reviewed copies of `index.html`, `events.js`, and `board.js`. Read the contents as well as the filenames. Keep only the fictional public records. The starter requires no keys. A private file in a public repository can be visible even if your app never links to it.

</details>

## Make a release decision

1. Open the exact folder you intend to share. Check the initial list, both filters together, an empty result, and Clear filters. Run the [full checklist](../labs/board/README.md).
2. Ask someone unfamiliar with your controls to find an event with no mandatory cost. Watch without helping. Record one hesitation. If nobody is available, mark this check as pending.
3. Make sure a second person can distinguish fictional data from real listings. Check that no personal information or external service credentials appear in the files.
4. Save the working version with a name you can find again. Decide what would make you take the release down.

If you used an agent to run checks, ask which version it opened and whether any checks were skipped. Verify one important behavior yourself.

## Deliver the product

For a private handoff, zip just the reviewed folder. Ask the recipient to extract it and open the HTML file. Confirm that it works outside your own project directory.

For a public link, the following route uses GitHub Pages. You’ll need a GitHub account and permission to publish everything you include.

1. Create a separate public repository for your finished board. Keep the course repository separate.
2. Upload the three reviewed files at the repository root. Commit them to the main branch. Review the file list on GitHub.
3. Open **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select your main branch and its root folder. Save.
4. After deployment succeeds, open the published site in a private window. Repeat one normal case and the empty result. A local pass tells you nothing about a missing uploaded file.
5. Save the link and commit ID together. If the build fails, inspect the deployment log before asking for another code change.

This project can use static hosting because the browser reads public files. It makes no paid model requests. Check your host’s limits and any charges before adding storage, authentication, or a live feed.

**Keep a release note.** Include the delivered version, who tried it, what passed, and what remains unknown. If you held the release, record what must change, then try again.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

[Next lesson · The dashboard is green. Customers disagree.](signals.md)
