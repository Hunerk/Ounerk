# Ounerk OCI Manager

A self-hosted Oracle Cloud Infrastructure (OCI) account and instance management panel for Cloudflare Workers.

**Status: initial project setup — not ready for production or OCI credentials.**

## Security first

Ounerk is being implemented independently. It will not import code, GitHub Actions, dependencies, deployment links, or automatic upstream-sync workflows from `oci-helper-serverless-cf`.

Security goals:

- Use OCI's official API request-signing protocol; never ask for an Oracle Console password, session cookie, or browser login.
- Keep the OCI API private key inside the operator-controlled Cloudflare environment. Encrypt it before database persistence; never log or return it from an API.
- Require independent panel authentication, secure sessions, CSRF protection, rate limits, and explicit authorization on every API route.
- Use a dedicated OCI IAM user/group and narrowly scoped policies. Do not recommend tenancy-wide administrator policies.
- No background instance termination, account deletion, credential rotation, or other destructive action without an explicit user action.
- No third-party telemetry, remote code loading, or automatic synchronization from an upstream repository.

These controls reduce exposure; they cannot guarantee that Oracle will never suspend an account or reclaim an instance. Oracle's Terms, capacity policies, account status, and service limits remain outside this project's control.

## Planned feature scope

The target is the practical OCI management feature set of the reference project:

- OCI account/profile and region configuration
- Compute instance inventory and details
- Instance create, start, stop, reboot, and terminate
- Boot/block volume and attached resource visibility
- Public/private IP and basic VNIC/network visibility
- Availability, quotas/limits, and instance shape information
- Instance-capacity monitoring / optional user-controlled capacity polling
- Task history, operation logs, and notifications

Features will be added only after their OCI permissions and security implications are documented. The panel will not request broader permissions merely to make setup easier.

## Deployment

Cloudflare Workers + D1 is the intended deployment target. Deployment instructions will be added after the authentication, encryption, and OCI-signing implementation has been reviewed and tested.

Do not add OCI private keys or production secrets to this repository, GitHub Actions, issue reports, or chat messages.

## Development

The initial repository is a security-first project skeleton. It is not yet safe to connect to an OCI tenancy.
