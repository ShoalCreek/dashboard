#!/usr/bin/env python3
"""
Mailchimp API connectivity check.

Verifies that a Mailchimp API key (and optional audience/list ID) are valid
by calling the Marketing API's health-check and account endpoints.

Credentials can be passed as arguments or via environment variables:
  MAILCHIMP_API_KEY    (required)
  MAILCHIMP_SERVER      server prefix, e.g. "us21" (derived from the API key
                        suffix if omitted -- Mailchimp keys are formatted as
                        "<32-char-hex>-<server-prefix>")
  MAILCHIMP_LIST_ID     (optional) audience/list ID to additionally verify

Usage:
  python3 check_mailchimp_api.py [--api-key KEY] [--server us21] [--list-id ID]

Exit codes:
  0  API key (and list, if given) verified successfully
  1  Credentials missing or invalid
  2  Network/unexpected error
"""

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request


def server_from_key(api_key):
    if "-" in api_key:
        return api_key.rsplit("-", 1)[-1]
    return None


def api_get(server, path, api_key, timeout=15):
    url = f"https://{server}.api.mailchimp.com/3.0{path}"
    creds = base64.b64encode(f"anystring:{api_key}".encode()).decode()
    req = urllib.request.Request(url)
    req.add_header("Authorization", f"Basic {creds}")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--api-key", default=os.environ.get("MAILCHIMP_API_KEY"))
    parser.add_argument("--server", default=os.environ.get("MAILCHIMP_SERVER"))
    parser.add_argument("--list-id", default=os.environ.get("MAILCHIMP_LIST_ID"))
    args = parser.parse_args()

    if not args.api_key:
        print("ERROR: no API key provided (--api-key or MAILCHIMP_API_KEY)", file=sys.stderr)
        return 1

    server = args.server or server_from_key(args.api_key)
    if not server:
        print("ERROR: could not determine server prefix; pass --server (e.g. us21)", file=sys.stderr)
        return 1

    try:
        ping = api_get(server, "/ping", args.api_key)
        print(f"[ping] {ping.get('health_status', 'unknown')}")

        account = api_get(server, "/", args.api_key)
        print(f"[account] {account.get('account_name', '?')} "
              f"(total subscribers: {account.get('total_subscribers', '?')})")

        if args.list_id:
            audience = api_get(server, f"/lists/{args.list_id}", args.api_key)
            print(f"[audience] {audience.get('name', '?')} "
                  f"(members: {audience.get('stats', {}).get('member_count', '?')})")

        print("OK: Mailchimp API credentials verified")
        return 0

    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:300]
        print(f"ERROR: Mailchimp API {e.code}: {body}", file=sys.stderr)
        return 1
    except urllib.error.URLError as e:
        print(f"ERROR: network error reaching Mailchimp API: {e}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
