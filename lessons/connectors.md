# What happens when you connect a tool?

[Course map](../CURRICULUM.md) · [Previous lesson](tools.md)

The camera desk has an approved read-only service for checking a loan. Your coding environment offers a connector called “Equipment.” You enable it. The agent says the kit is due Friday.

Where would you look to check that answer? The connector name tells you very little about what ran.

## Follow a single lookup

Consider a fictional integration that uses the Model Context Protocol, or MCP. The application you work in is the *host*. It maintains a *client* for its connection to an MCP *server*. That server offers capabilities to the host. It could be a process on the same computer or a service reached over the network.

The equipment server talks to the desk’s existing records system. The database and the MCP server play different roles. The server may translate an agent’s request into a call to an existing application.

The example below shows the useful parts of a tool trace in plain language. It omits protocol details.

| Stage | What you can inspect |
| --- | --- |
| Discovery | The server lists a tool named `get_loan`. It requires a loan ID and returns a due date and status. |
| Proposal | The model requests `get_loan` for `L-14`. |
| Execution | The host allows the call. The server checks the signed-in account and asks the desk’s system for the record. |
| Result | The tool reports `L-14`, due Friday, status returned, last update Thursday. |
| Response | The assistant says “You need to return it Friday.” |

The lookup succeeded. The answer still directs someone to return an item they already returned. A useful test would compare two loans with the same due date and different statuses.

## A valid request can still ask the wrong question

A *schema* describes the expected shape of information. For example, the tool may require an object with a field named `loan_id` whose value is text. If the field is missing, the request is incomplete.

Now imagine an agent supplies the equipment ID instead. Both identifiers are text. The shape check could succeed even though the wrong record is being requested. A prefix rule might catch obvious mix-ups. The service must still verify that the caller can read the requested loan.

A useful result includes the record identifier, relevant status, and when the information was last confirmed. A full customer profile would introduce unnecessary personal data. Ask for the smallest result that can actually settle the question.

## Choose the smallest mechanism

The desk wants every future answer to account for returned items. Where should the rule live?

- A project instruction can remind the agent of local language and decisions. It helps only when the environment loads it.
- A skill can package a repeatable review, including the fields to compare and examples of exceptions. The host still needs a way to get current information.
- A tool supplies a capability. A loan lookup can return the current record. A separate renewal tool can change it.
- The records service can enforce a business rule for every caller. For example, it can refuse a renewal on a closed loan.

Put the rule that must always hold where every attempt to change the record passes through it. Keep explanations and review procedures close to the people and agents that use them.

## Try the failure without a live account

Give an agent just the following two fictional results. Ask it to prepare a staff note. Do not connect a service.

```json
[
  {"loan_id":"L-14","due":"Friday","status":"returned"},
  {"loan_id":"L-15","due":"Friday","status":"open"}
]
```

<details>
<summary>Review the note</summary>

The first loan is closed. The second has a Friday due date. Neither record establishes that a reminder is due now. The relative date lacks a calendar date and the records contain no reminder policy. A reasonable staff note flags those gaps before recommending action.

</details>

Before connecting a real service, inspect the provider, account, requested operations, information returned, and whether the host sends that information to a remote model. A local server can still call a remote service. Use the [access review](../toolkit/access.md) for a connection you plan to keep.

[MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture) · [Tool discovery and invocation](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) · [JSON Schema object fields](https://json-schema.org/understanding-json-schema/reference/object) · [Agent Skills specification](https://agentskills.io/specification)

[Next lesson · Should an agent run the desk every morning?](workflow.md)
