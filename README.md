
# AWS-Hosted Personal Portfolio Website

## Overview

A personal developer portfolio website designed using HTML, CSS,
and JavaScript and deployed using Amazon S3 static website hosting.

The project demonstrates basic cloud deployment, object storage,
website hosting, and AWS access management.

## Live Deployment

Hosted using Amazon S3 Static Website Hosting.
http://aditi-portfolio-2026-demo.s3-website.ap-south-1.amazonaws.com/index.html

Note: The S3 website endpoint uses HTTP.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Amazon S3
- AWS IAM
- AWS Management Console

## AWS Architecture

1. Website files are stored in an Amazon S3 bucket.
2. S3 static website hosting serves the website.
3. A bucket policy grants public read access to website objects.
4. Visitors access the website through the S3 website endpoint.

## Project Structure

aws-portfolio/
- index.html
- style.css
- script.js
- assets/
- screenshots/

## Implementation Steps

1. Created an Amazon S3 bucket in the Mumbai region.
2. Uploaded the website files and assets.
3. Enabled S3 static website hosting.
4. Configured the index document.
5. Configured public access for website objects.
6. Added a bucket policy with s3:GetObject permission.
7. Tested the deployed website.

## Screenshots

### Portfolio Homepage
![Portfolio Homepage](screenshots/homepage.png)

![about Page](screenshots/about-page.png)

![Experience Page](screenshots/experience-page.png)

![Project Page](screenshots/projects-page.png)

![ Page](screenshots/contact-page.png)
### S3 Bucket
![S3 Bucket](screenshots/s3-bucket.png)

### Uploaded Website Files
![S3 Files](screenshots/s3-files.png)

### Static Website Hosting
![Hosting Configuration](screenshots/hosting-config.png)

### Bucket Policy
![Bucket Policy](screenshots/bucket-policy.png)


### Live Demonstration
![S3 bucket demo](screenshots/s3-demo.png)

## Key Learnings

- Understanding Amazon S3 object storage.
- Configuring static website hosting.
- Understanding bucket policies and IAM permissions.
- Configuring public read access.
- Deploying and testing a static website on AWS.

## Security Considerations

- Public access was limited to read-only object access.
- No credentials or sensitive files were uploaded.
- The bucket was used exclusively for public website content.
- S3 static website hosting uses HTTP rather than HTTPS.

## Future Improvements

- Configure HTTPS using an appropriate AWS hosting architecture.
- Add a custom domain.
- Explore automated deployment using GitHub Actions.
