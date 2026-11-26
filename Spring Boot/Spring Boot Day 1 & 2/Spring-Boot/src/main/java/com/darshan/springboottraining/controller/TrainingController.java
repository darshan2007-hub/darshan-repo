package com.darshan.springboottraining.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TrainingController {

    @GetMapping("/")
    public String home() {
        return "Spring Boot Day 1 & 2 training project is running!";
    }

    @GetMapping("/hello")
    public String hello() {
        return "Hello from Spring Boot!";
    }

    @GetMapping("/about")
    public String about() {
        return "This project is created for Spring Boot Day 1 and Day 2 practice.";
    }
}
