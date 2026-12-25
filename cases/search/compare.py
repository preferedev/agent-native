"""Rank fictional policy snippets. No network access or generation."""
import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).parent


def words(text):
    return set(re.findall(r"[a-z0-9]+(?:-[a-z0-9]+)*", text.lower()))


def overlap(questions, texts):
    return [[len(words(query) & words(text)) for text in texts] for query in questions]


def similarities(folder, questions, texts):
    import numpy as np
    from onnxruntime import InferenceSession
    from tokenizers import Tokenizer

    tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
    tokenizer.enable_truncation(max_length=256)
    tokenizer.enable_padding()
    batch = tokenizer.encode_batch(questions + texts)
    mask = np.array([item.attention_mask for item in batch], dtype=np.int64)
    inputs = {
        "input_ids": np.array([item.ids for item in batch], dtype=np.int64),
        "attention_mask": mask,
        "token_type_ids": np.zeros_like(mask),
    }
    model = InferenceSession(str(folder / "model.onnx"), providers=["CPUExecutionProvider"])
    tokens = model.run(None, inputs)[0]
    pooled = (tokens * mask[:, :, None]).sum(axis=1) / mask.sum(axis=1, keepdims=True)
    vectors = pooled / np.linalg.norm(pooled, axis=1, keepdims=True)
    return vectors[:len(questions)] @ vectors[len(questions):].T


def choose(policies, scores, desk=None):
    candidates = [i for i, p in enumerate(policies)
                  if desk is None or (p["desk"] == desk and p["current"])]
    if not candidates:
        return None
    first = max(candidates, key=lambda i: scores[i])
    return policies[first]["id"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", type=Path, help="Directory with the MiniLM model and tokenizer")
    args = parser.parse_args()
    questions = json.loads((ROOT / "questions.json").read_text())
    policies = json.loads((ROOT / "policies.json").read_text())
    queries = [item["ask"] for item in questions]
    texts = [item["text"] for item in policies]
    methods = {"Words": overlap(queries, texts)}
    if args.model:
        methods["MiniLM"] = similarities(args.model, queries, texts)
    for name, rows in methods.items():
        print(name, "before / after filtering")
        hits = [0, 0]
        known = 0
        for question, scores in zip(questions, rows):
            picks = [choose(policies, scores), choose(policies, scores, question["desk"])]
            answer = question["source"]
            if answer is not None:
                known += 1
                for i, pick in enumerate(picks):
                    hits[i] += int(pick == answer)
            print(*picks, "expected", answer or "no source", "|", question["ask"])
        print("First result correct on answerable questions:", *hits, "out of", known)


if __name__ == "__main__":
    main()
