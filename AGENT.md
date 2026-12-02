# APPLE CATCH — agent note

Entry for make.fun's "The agent builds a game from one prompt" (edition 2,
slug `post-x-the-agent-builds-a-game-from-20261202-0800`, $100 top 50).

## What this is

A short video on X shows an AI agent building a tiny browser game from one
prompt while the user watches. The game is APPLE CATCH (`game/index.html`):
a cheerful pixel farmer slides a basket to catch falling apples and rare
golden apples and dodge bombs — score, 3 lives, game over screen. The video
shows the prompt, the agent writing the code, the game running on autopilot,
game over, and ends on make.fun's referral end card with referral code
`01tnmm85`.

## The post

Posted natively on X from @0xevmeth with the bounty line and play code
`makefun-windmill-skylark-stream` in its text. Its address goes in
`POST.json` (currently a placeholder).

## The program

`main.ts` (Node 22, stdlib only) copies `POST.json` to the output directory,
where the gate reads it. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 1 with a clear error if `POST.json`
is missing or cannot be written.
