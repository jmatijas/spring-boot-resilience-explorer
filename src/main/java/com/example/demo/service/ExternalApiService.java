package com.example.demo.service;

import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class ExternalApiService {
    private static final Logger log = LoggerFactory.getLogger(ExternalApiService.class);
    private final RestClient restClient;

    public ExternalApiService(RestClient restClient) {
        this.restClient = restClient;
    }

    @Retry(name = "externalApi", fallbackMethod = "fallback")
    public String callFlakyApi() {
        log.info("Calling flaky API...");
        // This will fail if the status is not 2xx
        return restClient.get()
                .uri("/status/500,200") // Randomly returns 500 or 200
                .retrieve()
                .body(String.class);
    }

    public String fallback(Exception e) {
        log.error("All retries failed. Falling back. Error: {}", e.getMessage());
        return "Fallback response: The service is currently unavailable, but we caught the failure gracefully.";
    }
}
