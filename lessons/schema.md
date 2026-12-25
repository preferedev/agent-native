# What does one row mean?

[Course map](../CURRICULUM.md) · [Previous lesson](architecture.md)

C12 returned this morning. Somebody else wants it this afternoon. Your agent proposes a rule that each kit code can appear only once in the reservations table.

Is that exactly right, or will it prevent the camera from ever going out again?

## Decide what the table remembers

A database *schema* describes the structure of the records and some rules about allowable values. Start by finishing one sentence per table.

| Table | One row means | What identifies it? |
| --- | --- | --- |
| Kits | A physical item the desk owns | Kit code |
| Active holds | One current claim on an item | Kit code, while the claim exists |
| Loan history | One borrowing episode | Loan ID, even after the kit comes back |

One kit can have many loans over time. In this design it can have at most one active hold. Those are two different relationships between records. Storing history in the active table would force you to choose between losing old loans and blocking new ones.

## Read a constraint as a promise

Here is the active table from a [small SQLite exercise](../cases/restore.py).

```sql
CREATE TABLE holds (
    kit TEXT NOT NULL PRIMARY KEY REFERENCES kits(id),
    ticket TEXT NOT NULL UNIQUE
)
```

The *primary key* identifies a row. Here it prevents two active holds for one kit. `REFERENCES` links the code to a kit that exists. This is a *foreign key*. `UNIQUE` on the ticket prevents one ticket from appearing on a second active kit. Both fields are required. The exercise switches on foreign key checks for each connection.

Start with kits C12 and C25. Ticket T1 already holds C12. Predict the outcome of each attempt against that starting state.

<details>
<summary>C18 with T2, C12 with T2, then C25 with T1</summary>

C18 doesn't exist **in this exercise**. The foreign key rejects it. C12 exists, but the primary key prevents a second claim. C25 exists and is free, but T1 already belongs to C12. The ticket constraint rejects that one.

Run `python3 cases/restore.py` from the course root with Python 3.10+ and SQLite. The first three rejections correspond to those attempts. All data lives in memory. The later output belongs to [the restore drill](restore.md).

</details>

## What did we leave out?

These rules could still accept an existing camera under repair. They say nothing about whether the person is authorized to borrow it. They also let a retired ticket number be reused once the active row disappears. A rule that must hold across history needs a record that survives.

Now the desk wants one receipt covering a camera **and** a microphone. Removing the unique ticket constraint allows both rows, but where will the pickup time live? If it is a property of the whole order, keep it on a separate ticket record. Each item can refer to the same ticket. If items can be picked up separately, the actual pickup time belongs with each item.

A *join* lets a query bring those separate facts back together by matching IDs. A ticket with three items may produce three result rows. Counting rows after the join would count items. Counting distinct ticket IDs would count orders. Ask which number the desk really needs.

[SQLite foreign keys](https://www.sqlite.org/foreignkeys.html) · [Database constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Record a design choice](../toolkit/architecture.md)

[Next lesson · Does showing twenty rows make the search cheap?](query.md)
