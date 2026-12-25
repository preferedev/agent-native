# Open your first project

[First lesson](lessons/hour-late.md) · [Course map](CURRICULUM.md) · [Notebook](PROGRESS.md)

You can read the course on GitHub without an account. Start with the [calendar incident](lessons/hour-late.md). Open each worked answer after you’ve made a prediction. When you want to touch the software, choose one route below.

## I want to see something run

1. On the [repository home page](https://github.com/preferedev/agent-native), open the green **Code** menu, then **Download ZIP**. Extract the archive. On Windows, choose **Extract All** first.
2. Open the extracted folder that contains `README.md` and `lessons`. This is the course root. In `labs`, find `equipment`. Copy that whole folder to a new practice location outside the course.
3. In that copy, open `index.html` with a browser. The address starts with `file:`. Look for three camera kits. Hold C12, switch layouts, then reset. This is an offline demo. The original course files stay unchanged.

If you see source text on GitHub, you're reading the file. Open the extracted copy instead. A heading with no cameras usually means JavaScript didn't run. Check that `desk.js` and `desk.css` are beside `index.html` and that you opened the right copy. [Investigate missing files](lessons/page.md).

## I want an agent to build something

A coding agent needs a workspace and tools to change files. In your editor or coding app, look for **Open Folder** or **Open Project** and a session that can edit local files. Check the account's spending limits and the app's access settings. A cloud-only session may give you a separate copy to download. A chat with no file tools can help you reason through the examples.

Use a new empty folder for the [first agent session](lessons/first-session.md). Expect a page you can open yourself. Continue with the [print desk](labs/print-desk/README.md). Keep the checker separate. If the agent asks for a key, payment, or publishing access for this little page, stop and investigate.

## A lesson shows a command

A terminal runs programs in a particular folder. In an editor, open the extracted course root and choose **New Terminal**. Check the folder in the prompt or ask your agent to list the current folder before running anything. Look for `CURRICULUM.md` and `labs`. Read commands before using them.

- `node --version` asks Node.js for its version. Use 22 or newer for the calendar and studio. [Official downloads](https://nodejs.org/en/download).
- `python3 --version` asks Python for its version. Use 3.10 or newer for the local notebook and SQLite examples. On Windows, try `py -3` in place of `python3`. [Official downloads](https://www.python.org/downloads/).
- “Command not found” means the terminal couldn't locate the program. “No such file” with a lesson path often means you're in the wrong folder. Check both before asking an agent to install anything.

A ZIP has no Git history. That’s fine for trying a lab. A [clone](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) includes Git history. A [fork](https://docs.github.com/en/get-started/quickstart/fork-a-repo) creates your own repository on GitHub. Keep private notes out of anything you publish.

[GitHub’s download guide](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) · [Save your place](PROGRESS.md)
