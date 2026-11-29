# McGinnis Architecture

Built to deliver. A cloud architecture portfolio by Celeborn McGinnis, AWS Certified Solutions Architect – Associate.

**[Visit mcginnisarchitecture.com](https://mcginnisarchitecture.com)**

[![McGinnis Architecture home page](images/home.png)](https://mcginnisarchitecture.com)

## Live demos

Running on real AWS services. Open one and try it.

| Project | What you can see | AWS services |
| --- | --- | --- |
| **[SNS Notification Fan-Out](https://mcginnisarchitecture.com/project/fanningsns/project3.html)** | Publish one message and watch it deliver down two independent paths at once. | SNS, SQS, Lambda, API Gateway, DynamoDB, SES |
| **[Real-Time Movie Poll](https://mcginnisarchitecture.com/project/polling/project2.html)** | Vote and watch every open tab update on its own over a live WebSocket connection. | API Gateway WebSockets, Lambda, DynamoDB |
| **[Workflow Visualizer](https://mcginnisarchitecture.com/project/workflow/project4.html)** | Submit a job and follow it through a state machine that records each status change itself. | Step Functions, DynamoDB, API Gateway, Lambda |
| **[Order Processing](https://mcginnisarchitecture.com/project/orders/project8.html)** | Place a demo order, force a payment failure and watch the earlier steps roll back. | Step Functions, Lambda, API Gateway, DynamoDB |
| **[Nova Lite Summarizer](https://mcginnisarchitecture.com/project/summarizer/project7.html)** | Paste any text and get a summary from a foundation model, within a daily budget. | Bedrock, Lambda, API Gateway, DynamoDB |
| **[Website Chatbot](https://mcginnisarchitecture.com/project/chatbot/project9.html)** | Sign in and ask. Common questions are answered instantly and the rest go to a guarded AI model. | Bedrock Guardrails, Lambda, API Gateway, Cognito, DynamoDB |
| **[Moderated Image Gallery](https://mcginnisarchitecture.com/project/gallery/project5.html)** | Sign in, upload an image and see automated moderation decide whether it is published. | Rekognition, S3, Cognito, Lambda, API Gateway, DynamoDB |
| **[Habit Tracker](https://mcginnisarchitecture.com/project/habits/project6.html)** | Check in daily to build a streak. A scheduled job resets streaks that were missed. | EventBridge Scheduler, Lambda, API Gateway, DynamoDB |
| **[Serverless Contact Form](https://mcginnisarchitecture.com/project/contactform/project1.html)** | Send a form and receive a confirmation email moments later. | API Gateway, Lambda, SES, S3, CloudFront, Route 53 |

<table>
<tr>
<td width="50%"><a href="https://mcginnisarchitecture.com/project/fanningsns/project3.html"><img src="images/sns-fan-out.png" alt="SNS Notification Fan-Out"></a><br><sub>SNS Notification Fan-Out</sub></td>
<td width="50%"><a href="https://mcginnisarchitecture.com/project/polling/project2.html"><img src="images/movie-poll.png" alt="Real-Time Movie Poll"></a><br><sub>Real-Time Movie Poll</sub></td>
</tr>
<tr>
<td width="50%"><a href="https://mcginnisarchitecture.com/project/orders/project8.html"><img src="images/order-processing.png" alt="Order Processing"></a><br><sub>Order Processing</sub></td>
<td width="50%"><a href="https://mcginnisarchitecture.com/project/workflow/project4.html"><img src="images/workflow-visualizer.png" alt="Workflow Visualizer"></a><br><sub>Workflow Visualizer</sub></td>
</tr>
</table>

## Product walkthroughs

Guided tours of two larger applications.

| Project | What you can see | AWS services |
| --- | --- | --- |
| **[PaydayCompass](https://mcginnisarchitecture.com/project/paydaycompass/index.html)** | A serverless personal finance app with budgets, recurring bills and a payday calculator. The page walks through its architecture and four of its flows. | Cognito, API Gateway, Lambda, DynamoDB, Bedrock, SES, CloudFront |
| **[LinkedIn Post Pipeline](https://mcginnisarchitecture.com/project/linkedin/index.html)** | AI-drafted posts that wait for human approval, then publish on an exact schedule. | Bedrock, Lambda, EventBridge Scheduler, DynamoDB, SES, Cognito |

## Reference builds

Documented designs with in-browser simulations. They are not deployed, which avoids the cost of running them around the clock.

| Project | What you can see | AWS services |
| --- | --- | --- |
| **[Container Orchestration](https://mcginnisarchitecture.com/project/containers/index.html)** | A rolling deployment, one task at a time. | ECS Fargate, Application Load Balancer, VPC |
| **[Data Lake and Analytics](https://mcginnisarchitecture.com/project/datalake/index.html)** | From raw files to serverless SQL and dashboards. | S3, Glue, Athena, QuickSight |
| **[Multi-Region Disaster Recovery](https://mcginnisarchitecture.com/project/dr/index.html)** | Pilot light, warm standby and active-active, compared. | Route 53, DynamoDB, Lambda, API Gateway |
| **[Real-Time Operations Dashboard](https://mcginnisarchitecture.com/project/opsdash/index.html)** | Streaming events rolled up in near real time. | Kinesis Data Streams, Lambda, DynamoDB |
| **[VPC Network Design](https://mcginnisarchitecture.com/project/vpc/index.html)** | A three-tier network across two Availability Zones. | VPC, NAT Gateway, security groups |

## Certifications and training

- [AWS Certified Solutions Architect – Associate](https://www.credly.com/badges/d776bb52-c326-412a-9633-a8b18fb84484/public_url)
- [AWS Certified Cloud Practitioner](https://www.credly.com/badges/8565289e-d2a5-433a-8c2f-26bddc442c33/public_url)
- [Well-Architected Proficient](https://www.credly.com/badges/512653d8-dca3-4825-82d3-27a7ecbcc187/public_url)
- [AWS Knowledge: Cloud Essentials](https://www.credly.com/badges/1de5ee01-493c-4561-a6d9-988d67052d70/public_url)

## Get in touch

- Email: [contact@mcginnisarchitecture.com](mailto:contact@mcginnisarchitecture.com)
- LinkedIn: [celebornmcginnis](https://www.linkedin.com/in/celebornmcginnis)

---

© 2026 Celeborn McGinnis. All rights reserved. This repository describes the work and does not contain its source code.
