# Two confirmations, one camera

[Course map](../CURRICULUM.md) · [Previous lesson](last-seat.md)

Open the [equipment desk](../labs/equipment/README.md) in two fresh tabs. Hold C12 in each. Both actions succeed because each tab has a private copy of the inventory. A shared database will give everyone one record. Will that alone prevent two confirmations?

## Make the unlucky timing repeatable

The lab includes a separate [Python experiment](../labs/equipment/claims.py). Two workers use different connections to the same temporary SQLite database. Each reads the holder of C12. Both must reach a meeting point, called a *barrier*, before either can write.

This is a deliberate constraint on timing. Simply clicking fast could leave you waiting hours for a rare failure. Here both workers are guaranteed to have seen the old value if they get past the barrier.

With Python 3.10 or later and SQLite, run from the course folder or follow the trace below. The script creates and removes its own files.

```sh
python3 labs/equipment/claims.py
```

The first rule says “set the holder of C12 to this borrower.” The question mark stands for a value supplied separately by the program.

```sql
UPDATE kits SET holder = ? WHERE id = 'C12'
```

Suppose A writes first. A changes one row and gets a confirmation. B also finds a row with that ID. B overwrites A and receives a confirmation. The database has done everything it was asked to do, one write at a time.

## Put the condition where the decision happens

```sql
UPDATE kits SET holder = ?
WHERE id = 'C12' AND holder IS NULL
```

Here `NULL` means nobody holds the kit. The second write now matches zero rows. The program checks the number of affected rows and waits for the database transaction to commit before returning success. Leaving out either the condition or the reply check would undermine the result.

On Python 3.12.16 with SQLite 3.53.1, we ran the pair twelve times. All twelve unconditional trials returned two confirmations. All twelve conditional trials returned one confirmation matching the stored holder. Both borrowers won in different runs. The rule protects exclusivity. It offers no promise about fairness.

## What if the desk adds a receipt?

The service now writes the holder and a receipt in separate operations. Creating the receipt fails. Is it safe to tell the person to start over?

<details>
<summary>Find the point of commitment</summary>

If the holder was already committed, a second attempt may see a taken kit. First look up the original attempt. For future claims, put the conditional update and the required receipt record in one database transaction. Create the receipt only for a successful claim. Roll back both changes if either required step fails.

A delivered email cannot be rolled back with the database. Record the intent to send it with the claim, then handle delivery separately. Keep the receipt retrievable even if the email never arrives.

</details>

Zero changed rows can also mean the kit ID was wrong. A database busy error is a different outcome again. The experiment starts with one known kit, waits up to ten seconds for a lock, and stops on errors. It exercises one schedule under SQLite's write rules. A real service needs explicit answers for missing records, retries, expired holds and lost responses.

[SQLite isolation](https://www.sqlite.org/isolation.html) · [Transaction behavior](https://www.sqlite.org/lang_transaction.html) · [Python’s SQLite interface](https://docs.python.org/3/library/sqlite3.html)

[Next lesson · The email was sent. The request timed out.](delivery.md)
