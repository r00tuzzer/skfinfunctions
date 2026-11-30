# Azure Functions - Hello World

A minimal Azure HTTP-triggered Function in Python, ready to deploy via GitHub Actions.

## Project Structure

```
azure-hello-world/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD pipeline
├── HelloWorldFunction/
│   ├── __init__.py             # Function logic
│   └── function.json           # Trigger & binding config
├── host.json                   # Function host config
├── requirements.txt            # Python dependencies
├── local.settings.json         # Local dev settings (not committed)
└── .gitignore
```

## Local Development

**Prerequisites:** Azure Functions Core Tools, Python 3.11+

```bash
# Install dependencies
pip install -r requirements.txt

# Run locally
func start
```

Test it:
```bash
curl "http://localhost:7071/api/HelloWorldFunction?name=Azure"
# → Hello, Azure!
```

## Deploy to Azure

### 1. Create the Function App on Azure

```bash
az group create --name myResourceGroup --location eastus
az storage account create --name mystorageaccount --location eastus \
    --resource-group myResourceGroup --sku Standard_LRS
az functionapp create --resource-group myResourceGroup \
    --consumption-plan-location eastus \
    --runtime python --runtime-version 3.11 \
    --functions-version 4 \
    --name hello-world-func \
    --storage-account mystorageaccount \
    --os-type linux
```

### 2. Add GitHub Secret

In your GitHub repo → **Settings → Secrets → Actions**, add:

| Secret | Value |
|---|---|
| `AZURE_FUNCTIONAPP_PUBLISH_PROFILE` | Contents of your `.PublishSettings` file from Azure Portal |

### 3. Push to main branch

```bash
git push origin main
```

The GitHub Actions workflow will auto-deploy on every push to `main`.

## Auth Level

The function uses `authLevel: function` — requests must include a `?code=<function-key>` query param or `x-functions-key` header when calling the live endpoint.

To test the live endpoint:
```bash
curl "https://hello-world-func.azurewebsites.net/api/HelloWorldFunction?code=<YOUR_KEY>&name=World"
```
