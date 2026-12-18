# Expo Explore in EAS Workflows

This repository shows [Expo Explore](https://github.com/expo/explore) visual reviews that run entirely in [EAS Workflows](https://docs.expo.dev/eas/workflows/get-started/). There is no GitHub Actions setup and there are no repository secrets.

Comment `/explore` on a pull request. About 10 minutes later, the PR gets a comment with:

- a link to the hosted before/after report of each screen the PR changes, and
- an AI review of those changes from an [Agent Sessions](https://docs.expo.dev/preview/agent-sessions/introduction/) job (private beta).

See [PR #2](https://github.com/keith-kurak/expo-explore-eas-workflow-demo/pull/2) for a real run.

## The demo app

Trailmark is a small trail-guide app (Expo Router, native tabs). It has 4 tabs and a stack:

| Route | Screen |
| --- | --- |
| `/` | Today: trail of the day, weekly stats, nearby trails |
| `/trails` | Trails: difficulty filter and the full list |
| `/trails/[id]` | Trail detail. Explore opens it with `id: cedar-falls` from `parameters` in `.expo-explore/config.yaml` |
| `/saved` | Saved trails |
| `/profile` | Profile and settings |

The data is static and the app has no network images, so each capture is the same from run to run.

All of it is in one file: [`.eas/workflows/explore.yml`](.eas/workflows/explore.yml).

## How it works

```
/explore comment (OWNER, MEMBER or COLLABORATOR)
  │
  ├─ started            github-comment   "Capturing…" with a link to the run
  │
  ├─ explore            custom job       fetch PR head + base branch, then
  │                                      expo-explore capture --base <fork point> --head <PR head> --upload --json
  │                                        · builds on EAS (reuses a build with the same native fingerprint)
  │                                        · repacks the JS of each side in a hosted EAS workflow
  │                                        · captures both sides on Expo Simulators
  │                                        · hosts the report on Expo Hosting (token-gated link)
  │
  ├─ ai_review          type: agent      Claude Code downloads the before/after screenshots into a sandbox and
  │                                      looks at them, reads the PR description, commits and source,
  │                                      then uploads review.md as a sandbox artifact
  ├─ ai_review_result   custom job       downloads review.md
  │
  └─ report             github-comment   report link + AI review, or a failure note
```

The two comments are sticky. Each `/explore` updates them in place. A newer `/explore` on the same PR cancels a run that is still in progress.

## Set it up in your app

1. **Link the GitHub repository** to the Expo project (project settings → GitHub). The `pull_request_comment` trigger and the `github-comment` jobs need it.
2. **Get Expo Simulators access** for the account that owns the project (`eas simulator:availability --json`).
3. **Add a simulator build profile** to `eas.json`. Point it at an environment that has **no secret-visibility or file variables**, because Explore cannot repack a build that uses them:

   ```json
   {
     "build": {
       "explore": {
         "distribution": "internal",
         "environment": "explore",
         "ios": { "simulator": true },
         "android": { "buildType": "apk" }
       }
     }
   }
   ```

   This demo uses a custom environment named `explore` (Enterprise and Production plans), because the account has secret variables in `development`, `preview` and `production`. If your `preview` environment has no secrets, you can use `preview`. Use the same environment for the `explore` job in the workflow.
4. **Write the Explore config:** `npx @expo/explore setup --non-interactive --profile explore --mode deterministic --no-workflows`. Then run `npx @expo/explore doctor`. In this setup, ignore its GitHub Actions checks (step 6 and step 7).
5. **Choose where reports are hosted.** Explore deploys reports to a separate Expo Hosting project. Create it once with your own login and give it a preview URL, so that CI never needs to create projects:

   ```yaml
   # .expo-explore/config.yaml
   report:
     preview:
       hosting: eas
       owner: your-account
       project: your-app-explore
   ```

   Then create `@your-account/your-app-explore` and set its preview URL in its hosting settings.
6. **For the AI review**, connect Claude Code in the account's connection settings (Agent Sessions must be on for the account). To skip the AI review, delete the `ai_review` and `ai_review_result` jobs.
7. Copy `.eas/workflows/explore.yml`, commit it to the default branch, open a PR, and comment `/explore`.

## Notes

- **Why the capture is not in the agent job.** An agent job has no shell. Its sandbox has no Expo credentials and runs Node.js 22. Explore needs an Expo token to build, start simulators and deploy, and it needs Node.js 24.12 or newer. So a custom job does the deterministic capture, and the agent does what a model is good at: it judges the changes.
- **Costs.** Each run uses Expo Workflows minutes, two simulator sessions, and a build only when the native fingerprint changes. The AI review uses your Claude Code subscription.
- **Security.** Only comments from people with write access start a run, and PRs from forks do not trigger runs. The capture builds and runs the PR's code, so it can read the job's `EXPO_TOKEN` (Developer role). The agent job uses a Runner-role token with a budget of 0 builds and 0 simulator minutes.
- **Comment event data.** The `pull_request_comment` event does not include the PR's base branch. The job fetches `refs/pull/<n>/head` and uses the repository's default branch when the base is unknown.
