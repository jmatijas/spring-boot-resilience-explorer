package com.example.demo.controller;

import com.example.demo.service.ExternalApiService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class DemoController {

    private final ExternalApiService apiService;

    public DemoController(ExternalApiService apiService) {
        this.apiService = apiService;
    }

    @GetMapping("/api/test-retry")
    public Map<String, String> testRetry() {
        String result = apiService.callFlakyApi();
        return Map.of(
            "status", "success",
            "message", "Request processed",
            "data", result
        );
    }

    @GetMapping("/")
    public Map<String, String> index() {
        return Map.of(
            "project", "Spring Boot 3.4 Resilience Demo",
            "javaVersion", "21",
            "features", "RestClient, Resilience4j Retry",
            "endpoint", "/api/test-retry"
        );
    }
}
