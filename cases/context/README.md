# Measure the text sent on each turn

[Read the cost investigation](../../lessons/context-cost.md) · [See the policy records](../search/policies.json) · [Case library](../README.md)

The [counting script](count.py) constructs three inputs. It appends the same two **scripted** replies and follow-up questions for every variant. This keeps later wording constant so you can isolate how much text the first lookup contributes.

It sends no messages to a model. The counts use [tiktoken](https://github.com/openai/tiktoken) 0.12.0 and the `o200k_base` encoding. The script counts newline-separated plain text, including the JSON punctuation. It excludes provider message formatting, unseen instructions, tool schemas, image inputs and model output charges.

## Reproduce the counts

Use a disposable course copy with Python 3.12. Run these commands from the repository root in a Linux shell. The install and the first encoding lookup need network access. No API key is required.

```sh
python3.12 -m venv .count-env
.count-env/bin/python -m pip install tiktoken==0.12.0
.count-env/bin/python cases/context/count.py
```

Read the token splits, then the three input counts and their sum. Expect 909 tokens for the full collection, 633 for the current camera records, 222 for the selected passage and 137 for just the ID. The script adds each prior reply to the next input. It counts that text again on subsequent calls.

## Try a different question

Change the first question to “Where can I leave the camera after closing?” and look at the last two variants. The selected passage is still D, a rule about extensions. A small input can be exactly the wrong one. The replies are still the same scripted text. No ranking or generation happens in this script.

For a real run, compare the provider’s usage fields and the outcome of the task. To reset, discard the disposable copy. Keep private messages, actual usage exports and credentials out of the course repository.
