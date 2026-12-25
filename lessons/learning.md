![](../assets/lessons/learning.png)

# What a model learns from examples

[Course map](../CURRICULUM.md) · [Previous lesson](model-agent.md)

A marketplace receives 600 event descriptions a week. Organizers write prices in their own words. A staff member reads every description to decide whether the event can carry a Free label.

The team asks for “AI that understands prices.” The next decision depends on which part is hard.

For a record with two confirmed costs, a program can check whether both are zero. That rule is cheap, repeatable, and easy to test. The difficult part is turning “Admission complimentary, kit available at the door” into a reliable answer about mandatory costs. Even a human might need to ask whether people can bring their own kit.

## What training changes

Imagine a simpler model that receives a description and estimates whether attendance requires payment. During training it sees many descriptions paired with answers. Each time its estimates differ from the target answers, the training process can adjust internal numbers called *weights*. Over many examples, combinations of words become useful signals.

Suppose every free event in the training records came from libraries. A model could learn that “library” predicts free entry. That pattern would serve it well until a library hosted a paid class. The model can learn a relationship that predicts the historical labels while missing the reason those labels were assigned.

This is why the **source of the examples** matters. A thousand listings generated from one template may teach less about unfamiliar phrasing than a smaller set from several organizers.

## Why yesterday’s score can be misleading

Two copies of a weekly ceramics class share nearly all their wording. If Monday’s instance is part of training and Tuesday’s appears in a test, a high score may tell you little about a new organizer. The model has already seen something almost identical.

*Generalization* is the ability to handle unfamiliar inputs. To understand it, reserve examples the system has never used for training or tuning. For this marketplace, hold back entire organizers or a later period. Which split you choose depends on what will change after launch.

There’s a second source of error. Suppose the staff once marked “unknown price” as free because an old form required a yes or no. A system trained on those labels can become very good at repeating a decision the business now rejects. Adding a third answer, “needs confirmation,” might improve the product more than changing models.

## How a language model differs

A language model learns patterns across sequences of tokens. In a common training task it predicts the next token given preceding text. Repeating that task across a broad collection of material can teach patterns in language, code, and reasoning. Later training can make it better at following instructions and using tools.

When you ask it to read an event description, it generates an answer using the patterns in its weights and the context available now. It can write a fluent explanation of why “kit available” sounds optional even when the organizer never said that. A confident sentence supplies no new evidence about the venue.

A useful design separates the jobs.

1. Ask the model to extract the entry price, required extras, and exact wording that supports each field. Allow an unknown value.
2. Have ordinary code check whether the cited wording occurs in the source. A match shows that the words exist. A human might still need to check what they mean.
3. Apply the marketplace’s eligibility rule to the extracted facts. Route ambiguity to review.

The language model handles variation in wording. A stable rule decides which facts qualify. The product can now explain a result and change the policy without retraining a model.

## When someone asks you to “teach the AI”

That phrase can refer to several different changes.

| Problem | First change to consider | What changes |
| --- | --- | --- |
| It never saw the organizer’s updated fee | Retrieve the latest record when answering | The evidence in the current request |
| It keeps treating a suggestion as a requirement | Supply contrasting examples and clearer instructions | How you describe the task |
| It often emits unusable fields | Require a structured result and validate the values | What the software will accept |
| It repeatedly misses a stable, specialized distinction across many examples | Evaluate fine-tuning against the current system | The trained model or additional learned parameters |

Giving examples in a conversation affects that conversation. A product may also store information and bring it back later. Neither action, by itself, means the model’s weights were updated. Fine-tuning involves a separate training process.

For the event board, the first question is cheaper still. Can organizers give you a required-fee field at the source? If they can, the best place for AI might be helping them fill it in, with the organizer confirming the final value.

[Google’s introduction to generalization](https://developers.google.com/machine-learning/crash-course/overfitting/generalization) · [How language models work](https://developers.google.com/machine-learning/crash-course/llm)

[Next lesson · Who actually gets the recording?](decode-a-launch.md)
