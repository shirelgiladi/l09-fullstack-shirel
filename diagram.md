# Chef’s menu request

```mermaid
sequenceDiagram
    participant Phone as Phone browser
    participant Pages as Cloudflare Pages
    participant Worker as Chef Worker

    Phone->>Pages: Open the site
    Pages-->>Phone: Return index.html with the menu
    Phone->>Worker: Tap a dish button and send GET /?dish=N
    Worker-->>Phone: Return JSON with the answer and CORS header
    Note over Phone: Show the Hebrew answer beside the selected dish
```
