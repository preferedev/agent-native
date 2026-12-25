---
id: decode-a-launch
---

# Who actually gets the recording?

[Course map](../CURRICULUM.md) · [Previous lesson](model-agent.md)

*You need a browser and somewhere to jot down three sentences. No account, installation, money, or audio upload required.*

You open X and see this fictional launch post.

> Shipped a voice notes app this weekend. Built on Whisper large-v3. Weights on HF, code on GitHub, running on Replicate (YC W20). First 100 transcripts free 🎙️

Your friend runs a small research team. She sends you the post.

> “We promised our interviewees their recordings would stay on the laptop. Can we use this?”

**Make a call before you scroll.** Would you try the app, rule it out, or ask the founder a question? Write down the words in the post that influenced you.

## Follow one recording

When you tap **Transcribe**, software has to run a speech recognition model somewhere. That word *somewhere* matters more to your friend than any of the brand names.

Open these four pages. You’re looking for one clue on each.

| Stop | What to look for |
| --- | --- |
| [OpenAI’s Whisper repository on GitHub](https://github.com/openai/whisper#setup) | Find the setup instructions. What would someone have to install to run Whisper themselves? |
| [Whisper large-v3 on Hugging Face](https://huggingface.co/openai/whisper-large-v3) | Look under **Performance and Limitations**. Could a transcript contain words nobody said? |
| [Whisper on Replicate](https://replicate.com/openai/whisper) | Find **Run time and cost**. Whose computers do the work if you call the hosted service? |
| [Replicate in Y Combinator’s directory](https://www.ycombinator.com/companies/replicate) | Find the batch. What does W20 tell you about Replicate? What does it tell you about how the app handles recordings? |

<details>
<summary>Compare your notes</summary>

**GitHub** (GH) is where OpenAI shares code and instructions for running Whisper. A repository is a project’s files and change history. The setup instructions list a tool called ffmpeg for handling audio. Someone else's app can use that code while keeping its own code private.

**HF** means Hugging Face. The model page has a *model card*, a guide to what the model does and where it can fail. The *weights* are the learned numbers the software uses to recognize speech. Whisper can invent words. Keep the audio available for checking important quotes, subject to the speaker’s consent.

**Replicate** can run the model for you in the cloud. An *API* is the interface an app can use to request that work. With hosted transcription, a remote computer needs access to the audio. Downloading the weights and running the model on the laptop is a different arrangement.

**YC** means Y Combinator, a startup accelerator. **W20** means Replicate was in its Winter 2020 batch. That tells you something about the company’s history. It gives you no assurance about this app’s privacy.

</details>

## Could you reuse it?

A public link lets you read a project. An open-source license grants rights under specific conditions. Open weights means you can obtain the learned parameters. The code, weights, and hosted service can each have their own terms.

Check the license section of the GitHub project and the license field on the Hugging Face card. Record which artifact each statement covers. What else would you check before offering a hosted transcription product? The company’s YC profile cannot answer that question.

## Reply to your friend

Write three sentences. Give her a recommendation, explain where the audio appears to go, and name one thing that could change your recommendation.

<details>
<summary>Read one possible reply after writing yours</summary>

“I’d keep the interviews out of this app for now. The post suggests Replicate processes recordings in the cloud, which would break our promise even if they deleted everything immediately. I’d reconsider if we could verify a fully local mode that never sends recordings off the laptop.”

The launch post is a clue. You still need evidence of how the actual app behaves. The GitHub link points to Whisper, so inspecting that repository alone cannot answer the question about the app.

</details>

## Give your agent a job

Suppose the founder shares the app’s source code. Your agent proposes turning off Wi-Fi and transcribing a test clip. If it works, the agent will mark the app safe.

**What could that test miss?**

<details>
<summary>Reveal the missing test and a stronger brief</summary>

The app could save a copy and upload it when the connection returns. Try giving the agent this brief.

> Use a synthetic recording only. Trace what happens from tapping Record through transcription, storage, and deletion. Check for queued uploads, backups, and error reports that contain audio. Test offline and again after reconnecting. Show me the evidence for each finding, which version you tested, and what remains unknown. Don’t use real interviews or change the app.

A successful offline test shows that one transcription can finish offline. It cannot establish everything the app may send later. If the evidence is incomplete, keep the interviews out of the app.

</details>

## One last twist

The founder replies, “We’ve switched to a different cloud provider and they keep recordings for zero days.”

Does that change your answer? Explain why in one sentence.

<details>
<summary>Check your reasoning</summary>

The promise was about where recordings travel. A promise about how long a provider keeps them answers a different question.

</details>

**You’re done** when you can explain the launch post to a friend in plain language, identify which claim affects the decision, and say what evidence you’d need before changing your mind.

*Keep your three-sentence recommendation. On the next launch you see, try the same exercise with one unfamiliar claim.*

[Next lesson · The cheapest message can start an expensive run](brief.md)
