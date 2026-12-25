# The new cover is live. Why do I still see the old one?

[Course map](../CURRICULUM.md) · [Previous lesson](release.md)

You updated a course cover. The agent checked the latest commit and opened the published page in a fresh browser. Both show the new illustration. A returning reader still sees the old one.

The agent suggests another deployment. What could a second deployment tell you that you couldn’t learn by inspecting one request?

## Separate the claims

A commit records a version. A deployment makes files available to visitors. A page tells the browser which files to request. The browser can reuse an earlier response for a particular address. All four steps can succeed while two people see different covers.

Start with the affected page. Inspect the image address the browser selected. A page may offer a light and a dark image, or several sizes. If the agent tested a different address, you haven’t yet compared the same file.

Now suppose both visitors requested exactly the same address. Your agent brings you a network record that says `200 OK` for the returning visitor. Does that prove the server sent the current file?

<details>
<summary>Read what the status leaves out</summary>

A browser can reuse a stored response, including its original status. Look for the response body and whether a new request reached the server. Checking only that the address returned a success code leaves the question open.

</details>

## Run the same request twice

We used a local HTTP service and a fresh Chromium session. A text file containing a single letter stood in for the illustration so we could compare versions without guessing from a screenshot.

The first response carried `Cache-Control: max-age=300`. For this experiment, the browser could reuse the stored response for five minutes. We switched the service to B immediately after the first read. The browser stayed on the same page. We counted requests at the service.

| Browser action | Status | Body | New requests at the service |
| --- | ---: | --- | ---: |
| Read the original address | 200 | A | 1 |
| Read it normally after the switch | 200 | A | 0 |
| Bypass the browser cache for this read | 200 | B | 1 |
| Read the original address normally again | 200 | A | 0 |
| Read a new address for B | 200 | B | 1 |

The fourth row is the surprising one. Seeing B once did not repair the returning reader’s view. We used the browser’s `no-store` request mode for the third read. It skipped the stored response and left the cache unchanged. The next normal read could still reuse A.

A cache considers a response *fresh* when its policy allows reuse without checking again. Freshness says how recently the browser needs to consult the service. The service can change its answer in the meantime.

[Repeat the experiment and inspect the code](../cases/README.md)

## Choose a release strategy

For an illustration that rarely changes, give the revised file a new name. Upload it first. Then update the page to request that name. Keep the old file available while older pages still refer to it. Verify both the updated page and a session that visited before the change.

For a price that must be current when a visitor pays, a new filename for every change would be an awkward design. The service can require the browser to check a stored response before reuse. The checkout still needs to verify the price when accepting an order. A browser tab can stay open long after it loaded a correct response.

## Change one observation

A teammate tries the new address with the browser cache bypassed. The service records one request and returns `404`.

**Would you ask the reader to clear their cache?**

<details>
<summary>Decide where to look</summary>

Start with the exact path and the deployed files. The service received the request and couldn’t find that resource. Compare capitalization and the release folder. If the page refers to a file that never shipped, repair the release or restore the previous reference.

In another trial, we set the service back to A and bypassed the browser cache for the original address. The service received the request and returned A with status 200. The browser accurately displayed what it received. Check the published version before touching the browser.

</details>

## Send a useful incident report

> In a returning session the original address displayed A without a new request. A browser cache bypass reached our test service and returned B. The next normal request still displayed A. Publish B under a new address, update the page after B is available, and verify a returning session. Keep A available for older pages.

That report fits the measured case. A public website may also have a content delivery network, a group of servers that can cache responses closer to visitors. A browser bypass alone cannot tell you which version the original server has. The local experiment didn’t include that extra step.

[MDN on browser cache modes](https://developer.mozilla.org/en-US/docs/Web/API/Request/cache) · [HTTP freshness rules](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2) · [Field guide](../references/field-guide.md)

[Next lesson · The dashboard is green. Customers disagree.](signals.md)
