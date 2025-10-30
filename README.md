<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

A NestJS microservice for generating documents (CVs, letters, invoices) with templates and subtemplates, using MongoDB and NATS. Includes a Gateway for HTTP access.
## Project setup

## Nats

Start NATS with Docker Compose (provided in the repo):

```bash
$ docker-compose up -d
```

## Microservice

```bash
$ cd ms-generate-doc
  npm install
```

## .env specification

Create a .env file at the root of the project. You can use the provided .env.example as a reference:

```bash

NATS_DNS=127.0.0.1
NATS_PORT=4222

MONGO_DB=mongodb://root:root@localhost:27017/docgen?authSource=admin


```
## Running the microservice

```bash
# Development mode
$ npm run start

# Watch mode (auto-reload)
$ npm run start:dev


```

## Gateway

```bash
$ cd gateway
  npm install
```

## .env specification

Create a .env file at the root of the project. You can use the provided .env.example as a reference:

```bash

NATS_DNS=127.0.0.1
NATS_PORT=4222



```
## Running the gateway

```bash
# Development mode
$ npm run start

# Watch mode (auto-reload)
$ npm run start:dev


```
## Gateway Endpoints

| HTTP Method | Endpoint                      | Description                      |
| ----------- | ----------------------------- | -------------------------------- |
| POST        | `/templates`              | Create a new template            |
| GET         | `/templates`              | List all templates               |
| POST        | `/subtemplates`           | Create a new subtemplate         |
| GET         | `/subtemplates`           | List all subtemplates            |
| GET         | `/subtemplates/:id`       | Get a specific subtemplate by ID |
| PUT         | `/subtemplates/:id`       | Update a subtemplate by ID       |
| DELETE      | `/subtemplates/:id`       | Delete a subtemplate by ID       |
| POST        | `/documents`              | Create a new document            |
| GET         | `/documents`              | List all documents               |
| GET         | `/documents/:id`          | Get a specific document by ID    |

