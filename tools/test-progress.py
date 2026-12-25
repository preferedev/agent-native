"""Exercise the local bookmark commands without opening the learner's files."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


class Notebook(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        root = Path(folder.name)
        tools = root / "tools"
        tools.mkdir()
        self.script = tools / "progress.py"
        shutil.copyfile(Path(__file__).with_name("progress.py"), self.script)
        self.template = root / "PROGRESS.md"
        self.original = "- [ ] [One](lessons/one.md)\n- [ ] [Two](lessons/two.md)\n"
        self.template.write_text(self.original)
        self.copy = root / "my-progress.md"

    def command(self, *args, success=True):
        result = subprocess.run([sys.executable, str(self.script), *args],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode == 0, success, result.stderr)
        self.assertEqual(self.template.read_text(), self.original)
        return result.stdout

    def test_resume(self):
        self.assertIn("0 of 2", self.command())
        self.assertFalse(self.copy.exists())
        self.command("done", "missing", success=False)
        self.assertFalse(self.copy.exists())
        self.assertIn("lessons/two.md", self.command("done", "one"))
        self.copy.write_text(self.copy.read_text() + "Private notes\n")
        self.assertIn("1 of 2", self.command("done", "one"))
        self.assertIn("2 of 2", self.command("done", "two"))
        self.assertIn("lessons/one.md", self.command("reopen", "one"))
        self.assertTrue(self.copy.read_text().endswith("Private notes\n"))

    def test_preserve_existing_work(self):
        for text in ["", "Notes only", self.original * 2, self.original.splitlines()[0]]:
            self.copy.write_text(text)
            self.command("done", "two", success=False)
            self.assertEqual(self.copy.read_text(), text)


if __name__ == "__main__":
    unittest.main()
