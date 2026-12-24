# L09 class exercise

**ShirelG · Technology Management**

I completed this assignment individually.

- [Frontend (Pages URL)](https://agent-card-shirelg.shirel-giladi.workers.dev/)
- [Chef Worker](https://chef-kitchen.shirel-giladi.workers.dev/)
- Worker examples: [`?dish=1`](https://chef-kitchen.shirel-giladi.workers.dev/?dish=1) and [`?dish=2`](https://chef-kitchen.shirel-giladi.workers.dev/?dish=2)

## Tunnel

I ran the tunnel experiment on December 24, 2026. All times are Israel local time.

| Time | Observation |
| --- | --- |
| 23:12 | I opened the [first tunnel address](https://busy-modular-burst-rewards.trycloudflare.com/hello.html) successfully from my own mobile phone over cellular data. |
| Approximately 23:21 | I stopped the tunnel with Ctrl+C. Refreshing the page returned Cloudflare Error 1033 while the local Python server was still running. |
| 23:23 | I restarted the tunnel, which generated a [new public URL](https://fashion-dev-ago-nano.trycloudflare.com/hello.html). |

## Git error and fix

Git reported `detected dubious ownership in repository` because the Windows user and Codex Sandbox ran under different accounts. I resolved it by marking this specific repository as trusted in Git:

```powershell
git config --global --add safe.directory C:/biu01/L09
```

## What I would never expose

I would never expose a directory containing credentials through a public tunnel because anyone with access to the URL could read those credentials and use them to access my accounts or services.

## Screenshots

### 1. Frontend on mobile

![Deployed frontend on a mobile phone](screens/01-site-mobile.jpeg)

I opened the deployed frontend on my mobile phone.

### 2. Worker JSON response

![Cloudflare Worker JSON response for dish 2](screens/02-worker-json.png)

The Cloudflare Worker returned a JSON response for dish number 2.

### 3. Frontend buttons

![Frontend displaying the chef’s answers for all three dishes](screens/03-button-working.jpeg)

The frontend called the Worker and displayed its answers for all three dishes.

### 4. Tunnel open

![Local HTML page opened through the active Cloudflare Tunnel](screens/04-tunnel-open.jpeg)

I opened the local HTML page through the active Cloudflare Tunnel using mobile cellular data.

### 5. Tunnel closed

![Cloudflare Error 1033 after the tunnel was stopped](screens/05-tunnel-closed.jpeg)

Refreshing the page after stopping the tunnel returned Cloudflare Error 1033.
