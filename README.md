# @fanowl/n8n-nodes-fanowl

This is the official n8n community node for [FanOwl](https://fanowl.dev). It gets public social media data into your n8n workflows: profiles, posts, videos, comments, search results, transcripts and ad libraries.

[FanOwl](https://fanowl.dev) is an API that returns public data from TikTok, Instagram, YouTube, X, LinkedIn, Facebook, Threads and Bluesky, plus the Meta, Google and LinkedIn ad libraries, with one API key. It only reads what anyone can see without logging in.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Usage](#usage) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. In n8n, go to **Settings → Community Nodes → Install** and enter `@fanowl/n8n-nodes-fanowl`.

If you do not see the **Install** button, start n8n with the environment variable `N8N_UNVERIFIED_PACKAGES_ENABLED=true`: n8n 3 turns off community nodes that n8n has not verified yet by default.

## Credentials

1. Create an API key in the [FanOwl dashboard](https://fanowl.dev/app). New accounts get 100 free credits, no card needed.
2. In n8n, create a **FanOwl API** credential and paste the key. n8n checks it with a free request.

## Operations

| Resource | Operation | What it does |
|---|---|---|
| **Account** | Get Credit Balance | Retrieve the credits left in your account. Free. |
| **Ad Library** | Get Facebook Company Ads | List the ads of a Facebook Page in the Meta Ad Library |
|  | Get Google Company Ads | List the ads of an advertiser in the Google Ads Transparency Center |
|  | Search Facebook Ads | Search the Meta Ad Library by keyword |
|  | Search LinkedIn Ads | Search the LinkedIn Ad Library by company name |
| **Bluesky** | Get Posts | List the latest posts of a Bluesky account |
|  | Get Profile | Retrieve a Bluesky profile with its follower counts |
|  | Search Posts | Search public Bluesky posts by keyword |
| **Brand** | Get Mentions | List recent public posts that name a brand on YouTube, TikTok, Threads and Bluesky |
| **Comment** | Analyze | Summarize the comments of a post with AI: sentiment, topics, questions and complaints |
|  | Get Many | List the comments of a post on any supported platform, in one shape |
| **Creator** | Get Accounts | List the accounts a creator links to across platforms, starting from one profile |
|  | Look Up Username | Check which platforms have a profile with this username |
| **Facebook** | Get Page | Retrieve a public Facebook Page |
|  | Get Post | Retrieve a public Facebook post or reel |
|  | Get Posts | List the latest posts of a public Facebook Page |
|  | Get Transcript | Retrieve the transcript as text, SRT, WebVTT or timed segments |
| **Instagram** | Get Post | Retrieve a public Instagram post or reel |
|  | Get Posts | List the latest posts of a public Instagram account |
|  | Get Profile | Retrieve a public Instagram profile |
|  | Get Reels | List the latest reels of a public Instagram account |
|  | Get Transcript | Retrieve the transcript as text, SRT, WebVTT or timed segments |
|  | Search Reels | Search public Instagram reels by keyword |
| **LinkedIn** | Get Company | Retrieve a LinkedIn company page |
|  | Get Company Posts | List the latest public posts of a LinkedIn company |
|  | Get Post | Retrieve a public LinkedIn post |
|  | Get Profile | Retrieve the public LinkedIn profile of a person |
| **Threads (Meta)** | Get Posts | List the latest posts of a Threads account |
|  | Get Profile | Retrieve a Threads profile |
|  | Search Posts | Search public Threads posts by keyword |
| **TikTok** | Get Profile | Retrieve a TikTok profile |
|  | Get Transcript | Retrieve the transcript as text, SRT, WebVTT or timed segments |
|  | Get Video | Retrieve a TikTok video with its metrics |
|  | Get Videos | List the videos of a TikTok account |
|  | Search by Hashtag | List TikTok videos that use a hashtag |
|  | Search Videos | Search TikTok videos by keyword |
| **X (Twitter)** | Get Post | Retrieve a public X post |
|  | Get Posts | List the public posts of an X account |
|  | Get Profile | Retrieve an X profile |
|  | Get Transcript | Retrieve the transcript as text, SRT, WebVTT or timed segments |
| **YouTube** | Get Channel | Retrieve a YouTube channel |
|  | Get Shorts | List the Shorts of a YouTube channel |
|  | Get Transcript | Retrieve the transcript as text, SRT, WebVTT or timed segments |
|  | Get Video | Retrieve a YouTube video or Short with its metrics |
|  | Get Videos | List the videos of a YouTube channel |
|  | Search Videos | Search YouTube videos by keyword |

The node can also be used as a tool by n8n AI agents.

## Usage

- **Limit**: lists ask for as many pages as they need to reach the limit, and each page is charged. A lower limit costs less.
- **Simplify**: on by default, returns up to 10 useful fields per item. Turn it off to get the full response.
- **Credits**: each operation costs credits ([pricing](https://fanowl.dev/pricing)). Failed and empty requests cost 0. Set **Options → Max Credits** to cap what each request may spend.
- **Transcripts**: choose text, SRT, WebVTT or timed segments. Where the operation offers AI transcription, it costs extra credits per minute of audio.
- **Instagram lists**: Instagram hides some fields, such as dates and likes, from visitors without an account, so they come as `null` in **Get Posts** and **Get Reels**. Use **Get Post** with the URL of each item to get more of them.
- **No data**: when a profile is private or has nothing to return, a single-item operation adds a `status` field to the simplified output, and a list returns no items.

Example workflow, ready to import: [transcripts of the latest videos of a YouTube channel](examples/youtube-channel-transcripts.json).

## Compatibility

Tested with n8n 3.7.5.

## Resources

- [FanOwl documentation](https://fanowl.dev/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Questions: hello@fanowl.dev

## License

[MIT](LICENSE.md)
