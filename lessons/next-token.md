# Why did it finish the sentence that way?

[Course map](../CURRICULUM.md) · [Previous lesson](learning.md)

A camera desk lends equipment to students. Its policy says, “Loan extensions require approval before the due date.” A student asks what happens if the deadline passed yesterday.

The assistant replies, “There’s a 24-hour grace period.”

That sounds like a policy a real desk might have. The only policy you gave it says nothing about a grace period. To decide how to fix this, you need to know what a language model does with a sentence.

## What enters the model

A tokenizer turns text into a sequence of numbers. Each number identifies a piece of text in a vocabulary. A piece might include a space, a word fragment, or punctuation. A model processes these units, called *tokens*.

We counted three strings using the `o200k_base` tokenizer. The spaces inside the quotation marks matter.

| Text | Pieces | Count |
| --- | --- | ---: |
| Camera returns after closing | "Camera", " returns", " after", " closing" | 4 |
| E-410 | "E", "-", "410" | 3 |
| G-2026-12-25-CAM_09_v2 | "G", "-", "202", "6", "-", "12", "-", "25", "-C", "AM", "_", "09", "_v", "2" | 14 |

A single identifier can cost more space than an entire question. Consider that when an agent wants to read thousands of log entries. Other tokenizers can split the same input differently. [Repeat these counts](../cases/context/README.md).

The model maps the numbers to vectors, lists of learned numerical values. This gives the model something it can calculate with. The same token can take on different meanings as the model processes its surroundings.

## Why word order matters

Compare “Return the camera before you close the case” with “Close the case before you return the camera.” The words are almost identical. A system that only counts words loses the order of operations.

A common model architecture, the *transformer*, uses information about position and a mechanism called *attention*. As the model processes a token, attention lets it combine information from other relevant positions. Different layers can build on the relationships learned in earlier layers. In a model that generates text left to right, the next prediction has access to the preceding text. Future words are still unknown.

Now return to “Loan extensions require approval before the due date.” Connecting *before* to *approval* matters. The model might correctly preserve that relationship and still supply an invented exception in the next sentence.

## What comes out

A generating model produces scores for possible next tokens. Software converts the scores into a probability distribution and selects a token. It adds the chosen token to the sequence and continues.

Imagine a simplified prediction after “There is a”. These numbers are illustrative.

| Possible continuation | Probability for the next piece |
| --- | ---: |
| " fee" | 0.45 |
| " grace" | 0.35 |
| All other pieces together | 0.20 |

A greedy decoder chooses the highest-scoring token. A sampling decoder can choose among several possibilities. A setting called *temperature*, when available, changes how concentrated the distribution is before sampling. Lowering it can make a favored continuation more likely. It cannot supply a missing policy.

The 0.45 above concerns what text might come next given that prefix. It tells you nothing about the fraction of borrowers who actually owe a fee. Once the answer begins “There is a”, the model has already started making a claim.

## Give uncertainty a useful outcome

The camera desk needs an answer the student can act on. One defensible answer follows.

> The policy requires advance approval. It doesn’t describe late requests. Contact the equipment desk before keeping the kit longer.

Give the assistant an explicit way to report insufficient evidence. Then include a late request in your evaluation. A model that always refuses could handle this question correctly while failing a student who asks how to extend a loan before the deadline. Test both.

If you learn tomorrow that the desk has a written late policy, your investigation changes. Find out whether the application retrieved it and whether the model received the relevant section. The next lesson separates those steps.

[Google on attention](https://developers.google.com/machine-learning/crash-course/llm/transformers) · [Hugging Face on transformer training](https://huggingface.co/learn/llm-course/en/chapter1/4) · [Decoding strategies](https://huggingface.co/docs/transformers/generation_strategies)

[Next lesson · Which policy did the model receive?](retrieval.md)
