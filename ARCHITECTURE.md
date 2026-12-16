# Architecture notes

How each project is put together, why, and what it costs to run. Every note
here comes from the stack file in `cdk/lib/` and the handlers in
`projects/<name>/backend/`.

Common to the live demos:

- **Serverless, pay per request.** Lambda at 128 MB, DynamoDB on-demand
  capacity, HTTP APIs. Nothing bills while idle.
- **Two independent stages.** Each stack is deployed twice, as `prod` and
  `beta`, with its own tables, functions and API. Nothing is shared, so
  tearing down one stage cannot touch the other. The one deliberate exception
  is the shared Cognito pool noted below.
- **Browser access is narrowed.** CORS on each API allows only that stage's
  site origin.
- **Least privilege.** Each function gets access only to the tables, queues
  or models it uses.
- **Point-in-time recovery** is enabled on the DynamoDB tables.

## Live demos

### SNS Notification Fan-Out
`cdk/lib/fanning-sns-stack.ts`
- **Flow:** API Gateway, Lambda, then an SNS topic with two subscribers. One
  is a Lambda that sends an email through SES. The other is an SQS queue read
  by a logging Lambda that writes to DynamoDB. A dead-letter queue catches
  messages that fail processing three times, and a CloudWatch alarm on its
  oldest-message age raises an alert.
- **Why:** SNS fans one publish out to independent consumers, so a slow or
  failing email path cannot hold up the logging path.
- **Tradeoff:** two paths means two places to fail. The queue and dead-letter
  queue make failures visible instead of silent.
- **Cost and safety:** the API stage is throttled (5 requests/second, burst
  10) so a public endpoint cannot trigger a flood of emails. Log items expire
  by DynamoDB TTL.

### Real-Time Movie Poll
`cdk/lib/live-poll-stack.ts`
- **Flow:** API Gateway WebSocket API with `$connect`, `$disconnect`, sync and vote
  routes, Lambda handlers, and three DynamoDB tables.
- **Why:** a WebSocket lets the server push every vote to every open tab, so
  there is no polling.
- **Tradeoff:** WebSocket state has to be tracked. Connection ids live in
  DynamoDB so a vote can be broadcast to everyone connected.
- **Note:** a WebSocket API has no browser CORS check, so the stage only
  changes naming, removal policy and the origin used in email links.

### Workflow Visualizer
`cdk/lib/workflow-visualizer-stack.ts`
- **Flow:** HTTP API, Lambda (create, get, list), a Step Functions state
  machine, DynamoDB.
- **Why:** the state machine writes each status change (validating,
  processing, complete) itself through Step Functions' native DynamoDB
  integration, so there is no Lambda inside the workflow.
- **Tradeoff:** the visible wait states are there for the demo. A real
  workflow would not pause on purpose.

### Order Processing
`cdk/lib/order-processing-stack.ts`
- **Flow:** reserve inventory, charge payment, ship, as a Step Functions state
  machine invoking Lambda tasks. Two DynamoDB tables hold orders and stock.
- **Why:** it shows a Saga-style compensating transaction. If a (simulated)
  payment fails, the machine releases the inventory it already reserved before
  marking the order failed.
- **Design decision:** tasks return `{success: true/false}` rather than
  raising errors. Out-of-stock and a declined payment are expected outcomes,
  so the machine branches on a Choice state instead of using error handling.
- **Tradeoff:** an insufficient-stock failure needs no rollback because
  nothing was reserved yet. Each failure path is handled on its own.

### Nova Lite Summarizer
`cdk/lib/nova-summarizer-stack.ts`
- **Flow:** HTTP API, one Lambda, Amazon Bedrock (Nova Lite), a DynamoDB
  counter.
- **Why two limits:** a public, unauthenticated model call is a real cost
  risk. API stage throttling stops a rapid burst before Lambda runs. A daily
  counter, checked and atomically incremented in the Lambda, stops a slow
  trickle that throttling cannot.
- **Tradeoff:** a daily cap means a busy day ends the demo early. That is
  chosen over an open-ended bill.

### Website Chatbot
`cdk/lib/website-chatbot-stack.ts`
- **Flow:** Cognito-authenticated HTTP API, a chat Lambda, a history Lambda,
  Bedrock behind a Bedrock Guardrail, DynamoDB.
- **Why:** a small deterministic FAQ layer answers what it can. Only the rest
  goes to the model, through a guardrail. Every reply says which path
  produced it (`faq`, `ai` or `guardrail`).
- **Security:** the browser never calls Bedrock. Only the chat function holds
  Bedrock permissions. Conversation history expires after 24 hours by
  DynamoDB TTL, with no cleanup job.
- **Shared sign-in:** uses the Cognito pool from `shared-auth-stack.ts`, the
  same one as the image gallery.

### Moderated Image Gallery
`cdk/lib/moderated-image-gallery-stack.ts`
- **Flow:** an authenticated upload lands in a private quarantine bucket. An
  S3 event invokes a Lambda that runs Rekognition moderation. Approved images
  move to a gallery bucket and the result is recorded in DynamoDB.
- **Why:** nothing is public until it passes moderation. Both buckets block
  all public access.
- **Design decision:** the upload buckets are separate from the website
  hosting bucket. The site deployment prunes anything not in its own source,
  which would silently delete uploads if they shared a bucket.
- **Shared sign-in:** the same Cognito pool as the chatbot. Destroying
  `shared-auth-stack.ts` breaks sign-in on both.

### Habit Tracker
`cdk/lib/habit-tracker-stack.ts`
- **Flow:** HTTP API with create, list, check-in and delete handlers, DynamoDB,
  and an EventBridge Scheduler job that invokes a Lambda once a day to zero
  the streaks of anyone who missed a day.
- **Tradeoff, stated on the page:** there is no sign-up. The browser makes a
  random id, keeps it in localStorage and sends it as plain request data. That
  is acceptable for a demo with nothing worth protecting. It is not a pattern
  for real user data, which is what the gallery's Cognito setup covers.

### Serverless Contact Form
`cdk/lib/contact-form-stack.ts`
- **Flow:** the page, served from S3 and CloudFront, posts to an HTTP API.
  A Lambda sends the message and a confirmation through SES.
- **Design decision:** written with low-level (`Cfn*`) constructs so the
  stack could adopt the hand-built production resources exactly as they
  existed, with no extra resources added.
- **Cost:** a 128 MB function with a 3-second timeout.

## Product walkthrough

### PaydayCompass
A guided page with no backend in this repo. It shows a serverless finance
app: Cognito sign-in, API Gateway, Lambda, DynamoDB, Bedrock and SES.

## Reference builds

Real, compilable stacks that are deliberately never deployed. Each page
simulates its behavior in the browser. They stay undeployed because they bill
by the hour even when idle.

| Build | What is modeled | Why not deployed |
| --- | --- | --- |
| Container Orchestration (`container-orchestration-stack.ts`) | ECS Fargate behind an ALB. Rolling updates through `minHealthyPercent` and `maxHealthyPercent`, with a circuit breaker, chosen over CodeDeploy blue/green as the simpler default. Two Lambdas expose status without giving the frontend ECS permissions. | The ALB and NAT gateway are flat hourly charges, roughly $75 to $200 a month idle. |
| Data Lake and Analytics (`data-lake-analytics-stack.ts`) | S3, a Glue database, crawler and table, queried with Athena. QuickSight is not provisioned, because it is an account-level subscription and not a stack resource. | The stored data is cheap, but QuickSight seats (about $9 to $24 per user a month) are not justified for an idle demo. |
| Multi-Region Disaster Recovery (`multi-region-dr-stack.ts`) | One region's half of a failover pair. A real setup would deploy it twice, with DynamoDB global tables and Route 53 failover records tied to a health check. | A second region costs money whether or not a failover ever happens. |
| Real-Time Operations Dashboard (`realtime-ops-dashboard-stack.ts`) | Kinesis Data Streams, a batched Lambda event source, DynamoDB rollup counters, an HTTP read route. | Kinesis bills per shard-hour, about $15 to $20 a month for one shard. |
| VPC Network Design (`vpc-network-design-stack.ts`) | Public, private-with-egress and isolated subnets across two AZs, one NAT gateway per AZ, with explicit subnet CIDRs. | A NAT gateway alone is roughly $35 to $90 a month idle. |

Cost figures are the estimates written in each stack file. Check current AWS
pricing before relying on them.
