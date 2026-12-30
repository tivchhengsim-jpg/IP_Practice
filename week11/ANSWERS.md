# Week 11 — Login, Roles and the Real API

## Question 1 — Give one request on the Campus Events API that returns 401 and one that returns 403. What is the difference?

A request to `GET /auth/me` without a JWT returns **401 Unauthorized** because the user is not authenticated. A student trying to create an event using `POST /events` with a valid JWT returns **403 Forbidden** because only organisers are allowed. HTTP 401 means authentication is missing or invalid, while HTTP 403 means the user does not have permission.

## Question 2 — The database leaks. Why can the attacker not log in as Dara, even though they have her passwordHash? What would change if we had used SHA-256 without a salt?

Even if the database leaks, an attacker cannot directly recover Dara's original password from her `passwordHash` because Argon2 is a one-way password hashing algorithm. Argon2 uses a unique salt and is computationally expensive, making password guessing more difficult. If we used SHA-256 without a salt, attackers could test common passwords much faster and use precomputed hashes to identify passwords.

## Question 3 — The JWT payload says "role": "STUDENT". A student edits it to ORGANISER and sends it. Which line of code refuses it, and why?

If a student changes the JWT payload role from `STUDENT` to `ORGANISER`, the token's signature will no longer be valid. The line `this.jwt.verifyAsync<JwtPayload>(token)` in `JwtAuthGuard` detects this and throws an error, which results in **401 Unauthorized**. Without the server's JWT secret, the student cannot generate a valid signature for the modified token.

## Question 4 — The Vue router guard already hides /events/new from students. Why must the API check the role again?

The Vue Router guard hides `/events/new` from students, but frontend restrictions can be bypassed by sending HTTP requests directly to the API. Therefore, the NestJS API must independently verify the JWT and the user's role using `JwtAuthGuard` and `RolesGuard`. This ensures that only authorised organisers can create events, regardless of which client sends the request.

## Question 5 — We keep the token in localStorage. What can an XSS attack do with it, and what would an httpOnly cookie change?

If an XSS attack injects malicious JavaScript into the application, the attacker may read the JWT stored in `localStorage` and steal it. An `httpOnly` cookie prevents JavaScript from directly reading the token, reducing this risk. However, cookies require additional protections, such as appropriate `SameSite` settings and CSRF defenses, because browsers may send them automatically with requests.