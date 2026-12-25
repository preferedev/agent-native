# Read a software launch

[Course map](../CURRICULUM.md) · [Field guide](field-guide.md) · [Model news](../field-notes/2026-12-25.md)

> Built with a coding agent. Open repo on GH. HF embeddings. Deployed on Vercel, with Supabase Auth and Postgres. Applying to YC.

Here GH means GitHub, HF means Hugging Face and YC means Y Combinator. A repository, often called a repo, holds project files. Embeddings are lists of numbers that help software compare related text. This fictional launch tells you where to start investigating. Trace a change to the app, then a visit to it. The two paths may involve completely different companies.

## Who made the change?

A **model provider** supplies a model. An **agent harness** selects context, offers tools and manages repeated calls. An **editor** or **integrated development environment** (IDE) helps you inspect and change code. An **agent development environment**, sometimes shortened to ADE, can organize multiple sessions and workspaces. A **software development kit** (SDK) supplies tools and libraries for building against a service. A **command-line interface** (CLI) lets you operate software with text commands.

Some products cover several roles. Ask which machine executed the command, which service saw the input and which account was charged. A local window can control a remote process. A local program can still call a remote model.

| You hear | Where to look | Decision |
| --- | --- | --- |
| “I opened the repo in [T3 Code](https://github.com/pingdotgg/t3code).” | Active session, selected agent and workspace | Does this session have the files I want to change? |
| “I gave it [project instructions](https://agents.md/).” | Loaded instructions and working directory | Which decisions should persist across sessions? |
| “We installed a [skill](https://agentskills.io/specification).” | Instructions, scripts and referenced resources | What can run and which access does it really need? |
| “It uses [MCP](https://modelcontextprotocol.io/docs/learn/architecture).” | Host, connected server, allowed tools and account | What data can cross the connection? |
| “I made a PR on [GitHub](https://docs.github.com/en/get-started/using-github/github-flow).” | Changes, checks, review, target branch and merge status | Which version was reviewed and did it ship? |

Git records versions. GitHub hosts repositories and collaboration. A **clone** gives you a working repository. A **fork** gives you your own hosted repository derived from another one. An **issue** can describe a problem. A **pull request** proposes a change. A **tag** can name a version. A downloadable **release** may include built files that differ from the source archive.

[Open your first project](../START.md) · [Trace a proposed change](../lessons/preview.md)

## What runs when a visitor arrives?

Suppose a student searches for an extension policy. A web host delivers the search page. A backend verifies access and looks up eligible documents. A model might convert the question into a vector. A second model might turn selected passages into an answer. The search could also return a paragraph directly.

| Service or artifact | What it might contribute | What to verify |
| --- | --- | --- |
| [Hugging Face Hub](https://huggingface.co/docs/hub/model-cards) | Weights, model cards, datasets or demos | Repository, revision, intended use, input limits and license |
| [Model inference service](https://replicate.com/openai/whisper) | Hardware and software that run a model for you | Which input leaves the device, where it is retained and who pays |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | Static files for a public exercise | Which files are served and whether the use fits the service limits |
| [Vercel](https://vercel.com/docs/deployments/environments) | Builds, preview URLs and production hosting | Which configuration and backend each deployment uses |
| [Supabase Auth](https://supabase.com/docs/guides/auth) | Account identity and sessions | Which account is signed in and where the app enforces its permissions |
| [Postgres through Supabase](https://supabase.com/docs/guides/database/overview) | Shared relational records | Constraints, permissions, backups and how to leave the provider |
| [Stripe](https://docs.stripe.com/api/idempotent_requests) | Payment operations exposed through an API | Test versus live mode, retry identity and confirmed outcome |

A **graphics processing unit** (GPU) is hardware suited to many calculations at once. A **central processing unit** (CPU) can run some of the same workloads, including the small [embedding trial](../cases/search/README.md). Model size, available memory, input length, simultaneous requests and latency targets affect the hardware choice. A model page can host files while a different company operates the hardware that handles a request.

A **managed service** takes on some operational work. Ask which tasks remain yours. A database provider can operate the database while your application still grants the wrong person access. A hosted model can produce fluent text from a retired rule.

## What did the launch actually prove?

A [Y Combinator company profile](https://www.ycombinator.com/companies/replicate) identifies an accelerator relationship and batch. “Applying to YC” is a statement of intent. A demo at [AI Engineer](https://ai.engineer/talks) shows what a presenter chose to demonstrate. Stars on GitHub show that people saved or appreciated a repository. None of these answers whether the system works for your users.

For a claim like “open and free,” ask what can be inspected, what can be reused and what it costs to run. A code license, model license, data license and service agreement can differ. In this course, for example, the [lessons, software and identity have different terms](../LICENSE.md).

## Test your reading

The student now asks for a guarantee that no question will leave their laptop. The founder offers to make the GitHub repository private and switch to open weights. Does that satisfy the request?

<details>
<summary>Follow the question</summary>

Repository visibility controls access to the code. Downloadable weights make local inference possible. The running app could still send the query to hosted search, logging, analytics or a remote model. Trace a fictional query through the actual program, including delayed work on reconnection. Decide which capability has to move or disappear before making the promise.

</details>

[Read a launch about voice recordings](../lessons/decode-a-launch.md) · [Estimate operating costs](../lessons/costs.md) · [Review an integration](../toolkit/access.md)
