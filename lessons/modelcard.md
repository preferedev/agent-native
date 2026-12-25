# Can the model see the word “never”?

[Course map](../CURRICULUM.md) · [Previous lesson](decode-a-launch.md)

Two policies end with opposite instructions. One says “Use the night drop after closing.” The other says “Never use the night drop after closing.” A search system gives both documents the same score.

Before replacing the model, open [the MiniLM model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2). Find the intended use, the vector size and the default length limit. Which one might explain the tie?

## Read a model page like a builder

The card describes an English sentence embedding model. It turns a short passage into 384 numbers. Our [search experiment](search-trial.md) compares those vectors. The model doesn't return a policy verdict or generate a reply.

The card also says inputs longer than 256 word pieces are truncated by default. Word pieces are tokenizer units. The limit for this embedding step is independent of how much text a later answering model can accept. The [course implementation](../cases/search/compare.py) explicitly sets its tokenizer limit to 256 positions, including special tokens.

## Test the boundary

We put the same repetitive equipment instructions before each final sentence. The [script](../cases/search/limit.py) tokenizes the two full documents, applies the limit, compares the resulting sequences and runs the local model. The question is “Where can I return my camera after closing?”

| Input | Tokens before truncation | Similarity to the question |
| --- | ---: | ---: |
| Long document ending in “Use…” | 345 | 0.4186 |
| Long document ending in “Never use…” | 346 | 0.4186 |
| First rule alone | Within limit | 0.4056 |
| Second rule alone | Within limit | 0.2731 |

The first two scores look identical when rounded. That alone wouldn't prove why. We also compared every input token ID **after truncation**. Both sequences were identical. No comparison using those sequences alone could recover the missing distinction.

The two short rules produce different inputs. Yet the affirmative version gets a higher score. We still need a trusted record of which policy is current. Search similarity cannot settle a disagreement between two authorities.

[Repeat the experiment](../cases/search/README.md) if you have the optional model files. Try moving the exception to the beginning. The original equality check should now stop the script. That failure tells you something important about where the information was lost.

## Which files can you ship?

A model page can link to weights, a tokenizer, sample code, training datasets and hosted ways to run it. Read the terms for the actual artifact and revision you intend to use. This card names Apache-2.0. That label alone cannot tell you what a separate application, training collection or remote service allows.

For an internal trial, record the revision and how you ran it. For redistribution, check license, attribution and notice requirements for the files you distribute. For hosted inference, check where input goes, what is retained and who gets billed. A public GitHub repository without a license is a poor basis for assuming reuse rights.

If you switch embedding models, decide how to update the stored vectors. Two models can each produce 384 numbers and place the same text in unrelated parts of their respective spaces. Re-embed the collection with the matching model and compare results on a held-back set before switching traffic.

[Hugging Face model cards](https://huggingface.co/docs/hub/model-cards) · [Hub licensing](https://huggingface.co/docs/hub/repositories-licenses) · [GitHub licensing](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)

[Next lesson · Would you switch to the model with 98% accuracy?](evaluation.md)
