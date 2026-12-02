# AWS Deployment Assignment – Simple Login and Registration System

This project contains a Flask REST API and an Express.js frontend, with three AWS deployment paths:
1. Both applications on one EC2 instance.
2. Flask and Express on separate EC2 instances.
3. Docker images in Amazon ECR and containers on Amazon ECS (Fargate) inside a VPC.

## Application
- Register with name, email and password.
- Login using email and password.
- Passwords are stored as Werkzeug password hashes, never as plaintext.
- SQLite is used for this assignment/demo. For production, use Amazon RDS and HTTPS.
- The frontend is served by Express. It calls Flask using a configurable API base URL.

## Requirements
- Python 3.11+
- Node.js 20+
- Docker Desktop / Docker Engine for container testing
- AWS CLI v2 for AWS deployment
- An AWS account and GitHub account

## Run locally

### Terminal 1 – Flask API
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```
API health: http://127.0.0.1:5000/api/health

### Terminal 2 – Express frontend
```bash
cd frontend
npm install
# Windows PowerShell:
$env:API_BASE_URL="http://127.0.0.1:5000"
# Linux/macOS:
export API_BASE_URL=http://127.0.0.1:5000
npm start
```
Open http://localhost:3000

## Important security notes
This is an educational deployment. Before production use, add HTTPS, CSRF protection if using cookies, rate limiting, stronger input validation, managed secrets, database backups, monitoring, and a production database. Never commit real credentials, private keys, `.env` files, or AWS access keys.

## Deployment documentation
See `Documentation/AWS_Deployment_Report.docx` and the task-specific `deployment_commands.txt` files. Replace every `YOUR_...` placeholder with your own values. Screenshots must be captured from your real AWS account; no sample/fabricated screenshots are included.
