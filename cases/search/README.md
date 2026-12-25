# Reproduce the campus search experiment

[Read the investigation](../../lessons/search-trial.md) · [Case library](../README.md)

The experiment ranks eight fictional policy records for eight questions. Seven have a known source. One has none. The [questions](questions.json) contain both the desk supplied to the search and the expected source used for scoring. The ranker sees the question text and, for filtered runs, the desk. It never receives the expected answer.

## Start without a model

Read the [policies](policies.json). For “Camera returns after closing,” count the distinct words that match each record. Ignore case and keep codes such as E-410 together. Choose the first record in file order if scores tie. Repeat after removing retired records and records outside the camera desk.

With Python 3.12 you can run the same method on every question. Open a terminal in a copy of this directory and run the following command.

```sh
python3 compare.py
```

The two columns show the first result before and after filtering. The baseline should find 4 of 7 expected records before filtering and 5 of 7 after. Both versions select F for the unanswered question. The script reports that row separately because there is no correct record to retrieve.

## Repeat with an embedding model

This optional run downloads software and roughly 90 MB of model data. Use a disposable directory outside the repository. Copy [compare.py](compare.py), [questions.json](questions.json) and [policies.json](policies.json) there. Review them before running. These instructions assume a Linux shell and Python 3.12.

```sh
python3.12 -m venv env
env/bin/python -m pip install numpy==2.3.5 onnxruntime==1.23.2 tokenizers==0.22.1
mkdir model
base=https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
curl -fL "$base/tokenizer.json" -o model/tokenizer.json
curl -fL "$base/onnx/model.onnx" -o model/model.onnx
env/bin/python compare.py --model model
```

The last command uses the local files and CPU. It makes no inference API calls. We used [this exact MiniLM revision](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/tree/1110a243fdf4706b3f48f1d95db1a4f5529b4d41). The script follows the model card’s pooling procedure. It averages the vectors of the tokens in a passage, excludes padding, scales each result to unit length and compares the directions. It limits each text to 256 word pieces. All the examples fit.

Our run found 5 of 7 expected records before filtering and 7 of 7 after. Both MiniLM searches returned G for the question with no source. Inspect the [row-level results](../../lessons/search-trial.md) before judging the aggregate. The score covers the first retrieved document. No language model generated an answer.

## Change the experiment

In your disposable copy, change only the desk on “Can I keep my gear longer?” to `books`. Keep the expected source D for this diagnostic run. The filtered search now has only C and H available. A correct ranking cannot recover a source that was excluded upstream. This is an intentional routing error.

Restore the desk. Add a new lost-tripod policy only if you can also write an expected answer and a case it should exclude. For example, a waiver for a damaged tripod tells you nothing about one that was lost.

Restore the original JSON files before comparing scores. If you want to test a method beyond these examples, set aside new questions before changing the method. The sample is too small to rank search products.

## When both policies look identical

For [the input limit investigation](../../lessons/modelcard.md), include [limit.py](limit.py) beside the original comparison script. Use the same environment, tokenizer and model directory.

```sh
env/bin/python limit.py model
```

The constructed documents put opposing rules after a repeated paragraph. We measured lengths of 345 and 346 positions before truncation. With the 256-position limit, the two ID sequences matched exactly. The two rules alone yielded different inputs. The model ran locally on CPU. Rounded similarity scores can vary with the runtime. Input equality can be checked directly.

To change the position of the rule, replace `prefix + rule` with `rule + prefix` in a copy. The equality check should stop the script before scoring. Return to the original file to reset.
