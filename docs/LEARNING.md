# Java fundamentals for JavaScript developers (~1 hour)

Read this **before** diving into the backend code. Every concept maps to something you already know from React/Node.

---

## 1. Classes vs objects (15 min)

**JavaScript (TS):**
```typescript
interface User {
  id: number;
  email: string;
}

const user: User = { id: 1, email: "a@b.com" };
```

**Java:**
```java
public class User {
    private Long id;
    private String email;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
}
```

In this project we use **Lombok** (`@Getter`, `@Setter`) to skip boilerplate getters/setters — like using a code generator.

**Key difference:** Java is **compiled** and **strongly typed**. Types are checked before the app runs, not at runtime.

---

## 2. Types you will see everywhere (10 min)

| Java | JS equivalent | Example in this project |
|---|---|---|
| `String` | `string` | email, name |
| `Long` | `number` | database IDs |
| `int` | `number` | stock quantity |
| `boolean` | `boolean` | active flag |
| `BigDecimal` | `number` (but safer for money) | unitPrice |
| `List<T>` | `T[]` | list of orders |
| `Optional<T>` | `T \| undefined` | findByEmail may be empty |

---

## 3. Packages and imports (5 min)

**JS:** `import { foo } from './bar'`

**Java:** 
```java
package com.eric.operationshub.service;

import com.eric.operationshub.entity.User;
```

Folders mirror packages. `com.eric.operationshub.service.AuthService` lives at  
`src/main/java/com/eric/operationshub/service/AuthService.java`.

---

## 4. Interfaces and records (10 min)

**Repository (like a typed DB client):**
```java
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

Spring generates the implementation automatically — similar to Prisma giving you `prisma.user.findUnique`.

**DTO record (like a TS type for API payloads):**
```java
public record LoginRequest(
    @NotBlank @Email String email,
    @NotBlank String password
) {}
```

Records are immutable data carriers — like TS `type` or `interface` for request bodies.

---

## 5. Annotations = decorators (10 min)

Java uses **annotations** (`@Something`) — think TypeScript decorators or Next.js route config.

| Annotation | What it does | JS analogy |
|---|---|---|
| `@RestController` | Marks a class as API controller | Express router file |
| `@GetMapping("/api/users")` | HTTP GET route | `app.get('/api/users')` |
| `@Service` | Business logic bean | Service module |
| `@Autowired` / constructor inject | Inject dependencies | Manual `require` but automatic |
| `@Entity` | Database table mapping | Prisma `model User` |
| `@Valid` | Validate request body | Zod parse |

Example from this project:

```java
@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {

    @GetMapping
    public List<SupplierResponse> findAll() {
        return supplierService.findAll();
    }
}
```

This is equivalent to:

```typescript
router.get('/api/suppliers', async (req, res) => {
  res.json(await supplierService.findAll());
});
```

---

## 6. Spring Boot layers (10 min)

```text
Controller  →  Service  →  Repository  →  Database
   (HTTP)      (logic)      (queries)       (PostgreSQL)
```

| Layer | Responsibility | React/Node analogy |
|---|---|---|
| **Controller** | HTTP in/out, status codes | Next.js route handler |
| **Service** | Business rules, transactions | Server action / service file |
| **Repository** | Database queries | Prisma client |
| **Entity** | DB table shape | Prisma model |
| **DTO** | API request/response shape | Zod schema / TS type |

**Rule:** Controllers stay thin. Logic goes in Services.

---

## 7. Dependency injection (5 min)

**Node (manual):**
```typescript
const userRepo = new UserRepository(db);
const authService = new AuthService(userRepo, jwt);
```

**Spring (automatic):**
```java
@Service
public class AuthService {
    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

Spring creates and wires objects at startup. You just declare constructor parameters.

---

## 8. Exception handling (5 min)

Instead of `try/catch` in every controller:

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<?> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(404).body(...);
    }
}
```

Like a global Express error middleware.

---

## 9. Where to read in this repo (5 min)

Start in this order:

1. `entity/Supplier.java` — what a DB row looks like
2. `repository/SupplierRepository.java` — how to query it
3. `service/SupplierService.java` — business logic
4. `controller/SupplierController.java` — HTTP endpoints
5. `config/SecurityConfig.java` — auth rules
6. `security/JwtAuthenticationFilter.java` — JWT middleware

---

## 10. Practice exercise (do this today)

1. Start the app (see README)
2. Open Swagger: http://localhost:8080/swagger-ui.html
3. Login via frontend, then call `GET /api/suppliers` in browser DevTools Network tab
4. Trace one request from `SupplierController` → `SupplierService` → `SupplierRepository`
5. Change something small — e.g. add a `notes` field to Supplier — and follow the same pattern through all layers

That single exercise teaches more than hours of passive reading.

---

## Cheat sheet: JS → Java in interviews

| Interview topic | What to say |
|---|---|
| ORM | "I used Spring Data JPA — entities map to tables, repositories handle queries" |
| Auth | "Spring Security with JWT — stateless, role-based with `@PreAuthorize`" |
| Validation | "Bean Validation on DTOs — `@NotBlank`, `@Email`" |
| Testing | "JUnit for unit tests, Spring Boot Test for integration" |
| API design | "RESTful resources, proper HTTP verbs and status codes" |

You already know HTTP, REST, auth concepts, and frontend integration. Java is mostly new **syntax** and **Spring conventions** — not new computer science.
