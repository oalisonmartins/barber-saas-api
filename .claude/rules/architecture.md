---
description: Apply these rules when defining module boundaries, dependencies, and use cases.
---

# Project architecture

- Organize code around business capabilities. Within each capability, keep business rules in the domain, workflow coordination in application use cases, and external integrations in adapters.
- Point source-code dependencies inward. Adapters may import application and domain code. The domain must remain independent of use cases, frameworks, databases, and transport protocols.
- Expose use cases through application-owned inputs and outputs. Inbound adapters translate requests into those inputs and map results back to the external protocol.
- When a use case needs an external capability, define a small port in the layer that needs it. Implement the port in an outbound adapter and inject the implementation at the application's entry point.
- Use the business vocabulary consistently within each bounded context. Keep business invariants with the domain model and introduce entities, value objects, or aggregates only when their semantics matter.
- Keep responsibilities focused and contracts as small as their consumers need. Introduce an abstraction when it protects a boundary or supports a real variation in behavior.