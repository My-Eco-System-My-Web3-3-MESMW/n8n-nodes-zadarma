# n8n-nodes-zadarma-app

n8n node for integrating **Zadarma** with n8n workflows.

This node allows you to connect n8n with Zadarma API to automate lead management, callbacks, and other CRM-related operations.

## Features

- Create and update entities in Teamsale CRM
- Trigger workflows based on Zadarma events (callbacks, leads, etc.)
- Supports error handling and `continueOnFail`

## Installation

### Community nodes (recommended)

In n8n:

1. Go to Settings -> Community nodes -> Install.
2. Find the app by npm Package Name "n8n-nodes-zadarma-app"

After install:

1. Credentials → Create New → Zadarma
2. Enter API Key + Secret from https://my.zadarma.com/marketplace/
3. Add Zadarma node to workflow


Restart n8n if required.

### Manual installation

```bash
npm install n8n-nodes-zadarma-app
```

---

Or for local development (restart n8n after setting the variable):

```bash
export N8N_CUSTOM_EXTENSIONS=/path/to/custom-nodes
```

## Credentials

This node requires Zadarma API credentials.

Create new credentials in n8n:

- API Token (required) from https://my.zadarma.com/marketplace/

The credentials are securely stored by n8n and used for all requests to the Zadarma API.

## Supported Resources & Operations

| Resource | Operations          |
|----------|---------------------|
| Lead     | Get, Create, Update |
| Callback | Create              |
| Customer | Get, Create, Update |
| Event    | Create, Update      |
| SMS      | Create              |

## License

[MIT](LICENSE.md)

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.
