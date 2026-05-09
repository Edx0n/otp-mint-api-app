# OTP Mint API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Fastify-4-000000?logo=fastify&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
High-performance OTP management service supporting RFC 6238/4226 standards.

## Features
- Secret provisioning
- Time-based verification
- In-memory persistence

## Tech Stack
- Node.js, Fastify, TypeScript, Zod, otplib

## API Reference
| Method | Path | Description |
| --- | --- | --- |
| GET | /api/otp | List all secrets |
| GET | /api/otp/:id | Get secret details |
| POST | /api/otp/:id/verify | Verify token |

## Getting Started
1. `npm install`
2. `npm run dev`

## Project Structure
- src/routes
- src/services
- src/store

## Available Scripts
- npm run dev
- npm run build

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)