flowchart TD
  A[User opens app] --> B[App Router]
  B --> C[Check session]
  C --> D{Session exists}
  D -- Yes --> E[Render Dashboard layout]
  D -- No --> F[Render Auth layout]
  F --> G[User selects Sign In]
  F --> H[User selects Sign Up]
  G --> I[Submit Sign In form]
  H --> J[Submit Sign Up form]
  I --> K[Invoke authClient signIn]
  J --> L[Invoke authClient signUp]
  K --> M[/api auth route]
  L --> M
  M --> N[better auth server handler]
  N --> O[Drizzle ORM -> PostgreSQL]
  O --> P{Auth success}
  P -- Yes --> E
  P -- No --> Q[Display Auth error]
  E --> R[Fetch Dashboard data]
  R --> O