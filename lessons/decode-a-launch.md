# Who actually gets the recording?

[Course map](../CURRICULUM.md) · [Previous lesson](search-trial.md)

You open X and see this fictional launch post.

> Shipped a voice notes app this weekend. Built on Whisper large-v3. Weights on HF, code on GitHub, running on Replicate (YC W20).

A friend wants to use it for interviews. She promised everyone their recordings would stay on her laptop. There’s one phrase in that post that matters most to her.

## Follow one recording

When you tap **Transcribe**, software has to run a speech recognition model somewhere. That word *somewhere* matters more to your friend than any of the brand names.

[Whisper](https://github.com/openai/whisper#setup) is a speech recognition model. OpenAI shares code and instructions on **GitHub**, often abbreviated GH. A repository holds a project’s files and change history. The code for Whisper and the code for the voice notes app can live in different repositories.

**HF** is Hugging Face. The [Whisper model page](https://huggingface.co/openai/whisper-large-v3) hosts the model’s *weights*, the numbers it learned during training. Its *model card* describes what it can do and where it makes mistakes. For example, a transcript can include words nobody spoke.

**“Running on Replicate”** is the phrase your friend cares about. [Replicate](https://replicate.com/openai/whisper) runs models on remote computers. An app can send audio through an API, an interface for asking another system to do work. If the app uses that service for these interviews, the audio leaves her laptop.

**YC** is Y Combinator, a startup accelerator. It works with groups of startups called batches. [Replicate’s directory entry](https://www.ycombinator.com/companies/replicate) puts it in the Winter 2020 batch, abbreviated W20. That explains the company’s background. It tells your friend nothing about where her recordings travel.

## Could you reuse it?

A public link lets you read a project. An open-source license grants rights under specific conditions. Open weights means you can obtain the learned parameters. The code, weights, and hosted service can each have their own terms.

A developer could download the same model and run it on the laptop. The transcript might look identical either way. Where the work happens depends on the app’s design.

## What your friend can conclude

The launch post gives her a good reason to pause. A promise that the cloud provider deletes audio immediately still permits the upload. Her promise concerns where audio travels, even for a moment.

If the founder offers an offline mode, a successful test with Wi-Fi turned off settles only part of the question. An app can queue uploads and send them when the laptop reconnects. That’s why a useful agent investigation would follow a synthetic recording through capture, storage, and reconnection before anyone trusts the app with real interviews.

[Follow the services behind a launch](../references/ecosystem.md)

[Next lesson · Can the model see the word “never”?](modelcard.md)
