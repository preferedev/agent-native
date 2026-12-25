# Which policy did the model receive?

[Course map](../CURRICULUM.md) · [Previous lesson](next-token.md)

A student asks whether they can leave a camera in the night drop. The assistant answers yes and cites an actual camera desk document. The campus closed that drop box last semester.

A citation can lead to the exact sentence that caused the mistake. Start there.

## Three records, one question

These are excerpts from the [fictional policy collection](../cases/search/policies.json). The desk and status fields come from the catalog.

| Record | Desk | Status | Text |
| --- | --- | --- | --- |
| A | Camera | Retired | Camera returns after closing go in the night drop beside the entrance. |
| B | Camera | Current | Hand camera kits to a staff member during opening hours. The unattended drop box has closed. |
| C | Books | Current | Book returns after closing go in the night drop beside the entrance. |

Search for “Camera returns after closing.” Which record shares the most words with the query? Which record can authorize the advice?

Record A wins the word count. It even belongs to the right desk. The disqualifying fact lives outside the sentence.

## How a document reaches an answer

When an application looks up material and supplies it to a generating model, the approach is often called *retrieval-augmented generation*, or RAG.

A small system could look up a policy by its ID. A larger collection may need a search index. The index helps locate passages without reading every document on every request. A team often divides a long manual into short passages called *chunks*. Each passage needs enough context to identify its subject, version and scope.

Imagine a chunk ending with “Returns are accepted at any hour.” The next sentence begins “This applies only to books.” Even a perfect quote from the first chunk gives the wrong impression. Keep exceptions with their rules or fetch the surrounding paragraph before answering.

Once the system has candidates, it ranks them, chooses what will fit in the request and passes that material to the model. Any one of those steps can lose the answer. Log the IDs and revisions at each step using safe test inputs.

## What an embedding adds

A search for “Can I keep my gear longer?” shares little wording with “Loan extensions require approval before the due date.” An embedding model converts a question or passage into a vector. Training encourages related texts to land near each other according to a chosen measure.

One measure, *cosine similarity*, compares the directions of two vectors. If they point the same way the score is 1. Two perpendicular vectors score 0. A score of 0.8 does not mean there is an 80% chance the passage answers the question. A wrong policy and its correction can be close because they discuss the same thing.

For a known equipment error such as `E-410`, a direct code lookup may be simpler. If users ask in ordinary language, semantic search can help. Some systems combine both approaches. Test the errors each method makes before paying to maintain both.

## Put a rule before ranking

When the desk and policy status are known, use them to decide which records are eligible. Then rank the eligible passages. If your service holds private documents, enforce the reader’s access rights before exposing their contents to the model. A relevance score cannot establish permission.

Why does order matter? Suppose you retrieve only A and reject it as retired. The system ends up with no answer even though B exists. Filtering first lets B compete for the available place. The catalog must still be accurate. If it marks two contradictory policies as current, ask the owner to resolve the conflict.

## Locate the first missing fact

| Observation | Next investigation |
| --- | --- |
| B is missing from the index | Was the current document imported and indexed? |
| B is indexed but never reaches the candidate list | Which desk and access rules did the search apply? |
| B wins the search but disappears from the model request | Did a length limit or a later selection step remove it? |
| The request contains B and the answer recommends the drop box | Inspect the generation instructions, competing evidence and how the application handles unsupported claims. |

In the last row, replacing the search engine would leave a correct passage in the same request. Try a more targeted check first. Ask the system to return the sentence that supports the recommendation. A person can compare the advice with that sentence before approving a rollout.

[Original RAG paper](https://arxiv.org/abs/2005.11401) · [Sentence Transformers on semantic search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html) · [Anthropic on adding context to chunks](https://www.anthropic.com/news/contextual-retrieval)

[Next lesson · What if none of the search results answer the question?](search-trial.md)
