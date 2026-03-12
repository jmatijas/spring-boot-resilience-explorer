package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class ClientConfig {

    @Bean
    public RestClient restClient(RestClient.Builder builder) {
        // Spring 6.1+ RestClient is the new synchronous client
        return builder
                .baseUrl("https://httpbin.org")
                .build();
    }
}
