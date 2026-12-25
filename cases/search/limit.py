"""Inspect exactly what reaches the embedding model used in compare.py."""
import argparse
from pathlib import Path

from tokenizers import Tokenizer
from compare import similarities


def run(folder):
    prefix = "Check the label on the camera case before you leave the equipment desk. " * 24
    rules = ["Use the night drop after closing.", "Never use the night drop after closing."]
    documents = [prefix + rule for rule in rules]
    tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
    tokenizer.no_truncation()
    tokenizer.no_padding()
    print("Full lengths", [len(tokenizer.encode(doc).ids) for doc in documents])
    tokenizer.enable_truncation(max_length=256)
    long_ids = [tokenizer.encode(doc).ids for doc in documents]
    short_ids = [tokenizer.encode(rule).ids for rule in rules]
    print("Long inputs identical", long_ids[0] == long_ids[1])
    print("Short inputs identical", short_ids[0] == short_ids[1])
    if long_ids[0] != long_ids[1] or short_ids[0] == short_ids[1]:
        raise RuntimeError("Inspect the tokenizer and policy lengths.")
    scores = similarities(folder, ["Where can I return my camera after closing?"], documents + rules)[0]
    print("Long, then short scores", [round(float(score), 4) for score in scores])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    run(parser.parse_args().model)
