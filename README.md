# Spring Boot 3.4 Resilience Demo (Java 21)

This project demonstrates how to use the new `RestClient` (introduced in Spring 6.1) along with Resilience4j for retrying requests.

## Key Features
- **Java 21**: Uses modern Java features.
- **Spring Boot 3.4**: The latest stable version of Spring Boot.
- **RestClient**: The new synchronous, fluent API for making HTTP requests.
- **Resilience4j Retry**: Configured via `application.yml` with exponential backoff.

## How to Run Locally
1. Ensure you have Java 21 installed.
2. Run `./gradlew bootRun`.
3. Access the demo at `http://localhost:8080/api/test-retry`.

## Configuration
The retry logic is defined in `src/main/resources/application.yml`:
```yaml
resilience4j:
  retry:
    instances:
      externalApi:
        maxAttempts: 3
        waitDuration: 2s
        enableExponentialBackoff: true
        exponentialBackoffMultiplier: 2
```
