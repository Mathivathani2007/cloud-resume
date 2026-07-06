# AWS Implementation Plan: Serverless Resume

This plan breaks down the **Cloud Resume Challenge** into actionable steps specifically tailored for **AWS**. 

We have already completed the prerequisite of creating the frontend HTML/CSS/JS (Step 0).

## Phase 1: Frontend Hosting & CDN (Steps 1 & 2)

**Goal:** Host the static resume files on an S3 Bucket, secure it with HTTPS, and serve it via a custom domain.

*   [ ] **1. Amazon S3 Bucket creation**
    *   Create a bucket (e.g., `resume.yourdomain.com`).
    *   Enable **Static Website Hosting**.
    *   Upload `index.html`, `style.css`, and `script.js`.
*   [ ] **2. Domain Setup (Route 53)**
    *   Purchase a domain via Amazon Route 53 (or transfer an existing one).
*   [ ] **3. SSL/HTTPS Certificate (ACM)**
    *   Request a free public SSL certificate in AWS Certificate Manager (ACM) for your domain in the `us-east-1` region.
*   [ ] **4. Content Delivery Network (CloudFront)**
    *   Create a CloudFront distribution pointing to your S3 bucket endpoint.
    *   Attach the ACM SSL certificate to ensure secure HTTPS access.
    *   Update the Route 53 Hosted Zone with an `A Record` (Alias) pointing to your CloudFront distribution.

## Phase 2: Serverless Backend (Step 3)

**Goal:** Build a serverless API that returns your website's total visitor count.

*   [ ] **1. DynamoDB Database**
    *   Create a DynamoDB table named `VisitorCount` with a Partition Key (e.g., `id` = `site`).
    *   Add an initial item `{"id": "site", "visits": 0}`.
*   [ ] **2. AWS Lambda Function**
    *   Write a Python (boto3) or Node.js function.
    *   The function should connect to DynamoDB, increment the `visits` by 1, and return the new number.
*   [ ] **3. API Gateway**
    *   Create an HTTP API or REST API to trigger the Lambda function.
    *   Enable **CORS** so your frontend can call the API without errors.
*   [ ] **4. Connect Frontend to Backend**
    *   Update the `script.js` file with your new API Gateway URL.

## Phase 3: Automation & CI/CD (Step 4)

**Goal:** Automate deployments so manual uploads to S3 or AWS console changes are no longer needed.

*   [ ] **1. Infrastructure as Code (IaC)**
    *   Use **AWS SAM** or **Terraform** to define the DynamoDB table, Lambda, and API Gateway.
*   [ ] **2. GitHub Actions Pipeline**
    *   Set up `.github/workflows/deploy.yml` in your code repository.
    *   Configure the workflow to sync new HTML/CSS to the S3 bucket automatically on `git push`.
    *   Configure it to deploy changes to the Lambda function and infrastructure.

---

> **Tip:** We'll tackle these steps iteratively. Don't worry if words like "CloudFront", "CORS", or "IaC" seem complicated right now. We will build it piece by piece!
