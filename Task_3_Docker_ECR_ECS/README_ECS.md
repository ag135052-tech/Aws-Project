# ECS notes

These task definitions are templates, not ready-to-register files. Replace `ACCOUNT_ID`, `REGION`, `TASK_EXECUTION_ROLE_ARN`, and the backend discovery name. Create the CloudWatch log groups first. ECS task definitions use awsvpc networking and Fargate. SQLite data in a task's writable layer is ephemeral and may be lost when a task is replaced; use RDS/EFS for persistent production data. For browser access, route `/api/*` through an ALB to the backend target group or use a same-origin reverse proxy; private Cloud Map DNS cannot be resolved by a public browser.
