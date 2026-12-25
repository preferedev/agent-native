# What if none of the search results answer the question?

[Course map](../CURRICULUM.md) · [Previous lesson](retrieval.md)

The camera desk wants to put an assistant on its website. An engineer shows you seven questions. The current search returns the expected policy first for all seven.

The next student asks, “What is the fee for a lost tripod?”

Which policy should the assistant use? Open the [eight short records](../cases/search/policies.json) before deciding.

## Inspect the comparison

We ran two searches on the same fictional collection. The first counted distinct words shared by the question and a policy. The second used a small embedding model called MiniLM. We repeated both after restricting the candidates to current policies for the requested desk.

These are recorded results. Each cell identifies the **first** record returned. We supplied the correct desk with each question. The last column gives the source we expected before running the experiment.

| Query | Words | Words filtered | MiniLM | MiniLM filtered | Expected |
| --- | --- | --- | --- | --- | --- |
| Camera returns after closing | A | B | A | B | B |
| Can I keep my gear longer? | H | B | H | D | D |
| How do I prove who I am at pickup? | A | B | G | G | G |
| Book returns after closing | C | C | C | C | C |
| Renew library books online | H | H | H | H | H |
| E-410 | E | E | E | E | E |
| E-401 | F | F | F | F | F |
| What is the fee for a lost tripod? | F | F | G | G | None |

[Inspect the method, reproduce the results or change an input](../cases/search/README.md)

## Two failures that need different changes

The first question returned the retired notice under both search methods. Restricting the candidates fixed it. Switching models alone would have left the wrong instruction in place.

For “Can I keep my gear longer?” both unrestricted searches selected H, a library rule allowing two extra weeks. After filtering, the word counter returned B. No eligible record shared any of the question’s words. A tie fell to the first eligible record. MiniLM selected D, the equipment extension rule. A better lexical system could use synonyms or reject zero matches. This experiment compared one deliberately small baseline with one embedding model.

Now look at the lost tripod. The word search returned a memory card policy. MiniLM returned a photo ID requirement. Neither passage says anything about a lost item. Every tested ranking had to choose a winner when records were available.

## Design the missing test

Suppose the team proposes a new rule. “If the assistant can’t quote a price, say the fee is $0.”

<details>
<summary>Review the proposal</summary>

A missing fee schedule leaves the amount unknown. A free replacement would require an explicit policy. Ask for a supported answer or a route to the desk.

Add a test with a fictional current rule that explicitly waives the fee. The answer should now change. If the system refuses both versions, it has learned to avoid one mistake at the cost of another.

</details>

You might also set a minimum similarity score. Choose that threshold using examples that include difficult valid matches and tempting false matches. Test it on new questions. A score that works for one model and collection may fail when either changes.

## Make the pilot decision

For a staff search tool, showing candidate passages with status and department could save time. An employee can reject a result that misses the question. For an automatic fee decision, I would require an approved fee source, an explicit match for the item and a safe response when the rule is missing.

The seven successful lookups demonstrate a narrow capability. We selected the questions ourselves, supplied the desk and used a tiny English collection. No answer generator ran. We measured neither answer quality nor how well the system recognizes a department, handles other languages or refuses unsupported claims.

A useful next trial would hold the policy list fixed and ask desk staff for questions we never used during development. Record correct lookups separately from safe handling of missing information.

[How to interpret an evaluation](evaluation.md) · [MiniLM model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)

[Next lesson · Who actually gets the recording?](decode-a-launch.md)
