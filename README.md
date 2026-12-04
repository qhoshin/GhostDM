# Discord GhostDM

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Discord.js-Selfbot-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js">
  <img src="https://img.shields.io/badge/Platform-Windows-black?style=for-the-badge&logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/Status-Experimental-orange?style=for-the-badge" alt="Experimental">
</p>

<p align="center">
  A simple Discord DM history cleaner built with Node.js.
  <br>
  Scans direct messages and identifies messages sent by your own account.
</p>

---

## ✨ Features

- 🧹 Identify your own messages in Discord DMs
- 📩 Support for direct messages and group DMs
- 📜 Scan message history in batches of up to 100 messages
- 🔍 Dry Run mode to preview messages without deleting them
- ⏱️ Configurable delay between deletion attempts
- 📊 Real-time progress and execution statistics
- 🛡️ Automatically skip messages that cannot be deleted
- 🔄 Continue scanning older messages
- 🔐 Secure authentication through environment variables
- ⚙️ `.env` configuration using dotenv
- 🚫 No hardcoded authentication credentials

## 📋 Requirements

- [Node.js](https://nodejs.org/) 24+
- Discord account
- DM Channel ID
- Internet connection

## 📥 Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/discord-ghostdm.git
cd discord-ghostdm
```

Install dependencies:

```bash
npm install
```

Create your environment configuration:

```bash
copy .env.example .env
```

## ⚙️ Configuration

Create a `.env` file in the project root:

```env
DISCORD_TOKEN=your_token_here
TARGET_DM_ID=your_channel_id_here
```

Configure the script in `index.js`:

```js
const TOKEN = process.env.DISCORD_TOKEN;
const TARGET_DM_ID = process.env.TARGET_DM_ID;

const DELETE_DELAY_MS = 600;
const DRY_RUN = true;
```

| Variable | Description | Default |
|---|---|---|
| `DISCORD_TOKEN` | Authentication credential | Required |
| `TARGET_DM_ID` | Target DM channel ID | Required |
| `DELETE_DELAY_MS` | Delay between attempts | `600` |
| `DRY_RUN` | Preview mode | `true` |

## 🔐 Authentication & Security

GhostDM uses environment variables to keep sensitive information outside the source code.

Authentication credentials are loaded through `dotenv`.

Example `.env.example`:

```env
DISCORD_TOKEN=your_token_here
TARGET_DM_ID=your_channel_id_here
```

**Security recommendations:**

- Never upload `.env` to GitHub.
- Never hardcode authentication credentials.
- Keep `.env` in `.gitignore`.
- Never share your authentication token.
- Use `.env.example` as a public configuration template.

## 🔍 Dry Run Mode

Dry Run allows you to scan chat history without attempting to delete messages.

Enable it in `index.js`:

```js
const DRY_RUN = true;
```

The script will:

- Fetch message history
- Find messages sent by your account
- Display timestamps
- Skip deletion

The default configuration is safe preview mode.

## 🚀 Usage

Start the application:

```bash
node index.js
```

The script will:

1. Load environment variables
2. Connect to Discord
3. Fetch the specified DM channel
4. Scan message history in batches of up to 100 messages
5. Filter messages by author ID
6. Process matching messages according to the configured mode
7. Display execution statistics
8. Disconnect after completion

## 💻 Example Output

```text
[+] Logged in as username
[+] Target channel: 123456789012345678
[+] Mode: PREVIEW

=====================================
Messages scanned: 250
Deleted: 0
Skipped: 0
Finished.
```

## ⚙️ How It Works

GhostDM retrieves message history in batches of up to 100 messages.

Messages are filtered by the authenticated account's user ID.

The application processes matching messages in chronological order and applies a configurable delay between processing attempts.

In Dry Run mode, messages are displayed without deletion attempts.

Errors are handled individually so that inaccessible messages do not interrupt the entire process.

## 📁 Project Structure

```text
discord-ghostdm/
│
├── index.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `discord.js-selfbot-v13` | Discord client library |
| `dotenv` | Environment variable management |

## ⚠️ Disclaimer

This project is provided for educational purposes.

Automating a normal Discord user account through a selfbot is against Discord's Terms of Service and may result in account restrictions or termination.

This project is not affiliated with Discord.

Use at your own risk.

---

<p align="center">
  Built with ❤️ using Node.js
</p>
