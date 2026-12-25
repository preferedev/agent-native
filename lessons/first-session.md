# What can your agent see?

[Course map](../CURRICULUM.md) · [Previous lesson](brief.md)

You have two copies of a project. You asked an agent to change the title. It says the edit is complete. You refresh the page. Nothing changes.

Before asking for a second edit, find out which copy the agent changed.

## Where an agent works

A project can be a folder on your computer. Each file has a name, contents, and a location called a *path*. Two files called `index.html` can live in different folders. Editing one leaves the other untouched.

A coding environment is the application where you direct the work. Some environments put the conversation beside an editor. Others let you manage several agents at once. You may see the name *agent development environment*, or ADE. You can also run an agent through a terminal, a window where programs accept text commands.

The important distinction is where the files live. An agent running on your computer might edit the same file your browser opens. A cloud agent might work in a separate copy on another machine. A chat assistant without file tools can describe an edit and leave both copies unchanged.

| What you see | What to confirm |
| --- | --- |
| A folder open in the sidebar | Which folder the active agent can read and change |
| A proposed change | Whether it has been applied or is waiting for approval |
| A preview in the editor | Which copy the preview uses |
| A completed remote task | How to review the changes before bringing them into your copy |

A repository is a project whose changes Git records. A workspace is the material available in one working session. One repository can have several workspaces.

## A first session in an empty folder

[New to project folders?](../START.md) Use a local coding agent that can open a folder. If you have only a chat window, read the two reports below and decide which one you would accept.

1. Create a new folder named `print-desk` in a location you can find. Keep it outside the course and your other projects. Open that folder in your agent.
2. Inspect its access settings. Choose the smallest available editing scope. Leave external integrations disconnected. A folder selection alone does not guarantee isolation.
3. Give the agent this request.

> Identify the current project by its folder name. List the files in that folder, including hidden entries. Stay inside this folder. Explain whether anything here could be overwritten. Make no changes.

An empty list is the expected result. Some editors create settings files. If an unfamiliar project appears, check the folder before continuing. Avoid pasting a full local path into a public issue.

Now ask for one visible change.

> Create only index.html. Make it a local page whose main heading reads “Print desk” and whose next line reads “Estimate sheets before printing.” Use plain HTML. No packages, scripts, network requests, or publishing. Tell me which file you changed.

Open the file from your file manager in a browser. The address should start with `file:`. HTML describes the page structure. The browser interprets that structure and displays the heading and sentence. A file with a hidden extra extension such as `index.html.txt` may open as text instead.

## Which report would you accept?

**A.** “I generated the page. Here is the HTML you can save.”

**B.** “I wrote print-desk/index.html and read back the heading. I couldn't open a browser.”

<details>
<summary>Compare the evidence</summary>

A hands you content. You still need to create the file. B reports an edit and a file check. You still need to open the page. An agent can be right about the contents and have no evidence about the display.

If the browser shows the old title, compare its address with the location of the edited file. Confirm the file was saved. Reload that exact address. A second edit adds uncertainty until you know which version you’re looking at.

</details>

## Keep a point you can return to

Make a copy of this folder beside the original. Name the copy `print-desk-start`. Continue in `print-desk`. To start over later, open a new copy of the saved folder. This keeps failed attempts available for comparison.

You’ll use the page in [the print desk project](../labs/print-desk/README.md). If you start that project later, the heading and sentence are the entire starting state.

[MDN on files and folders](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files) · [How an agent uses a tool](model-agent.md)

[Next lesson · When should you interrupt an agent?](agent-run.md)
