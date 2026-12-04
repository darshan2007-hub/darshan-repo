package com.example.notification.controller;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.dto.NotificationStats;
import com.example.notification.model.Notification;
import com.example.notification.model.NotificationStatus;
import com.example.notification.service.NotificationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @GetMapping
    public List<Notification> getAll(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String search) {
        return service.findAll(status, type, search);
    }

    @GetMapping("/stats")
    public NotificationStats getStats() {
        return service.stats();
    }

    @GetMapping("/{id}")
    public Notification getOne(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Notification create(@Valid @RequestBody CreateNotificationRequest request) {
        return service.create(request);
    }

    @PatchMapping("/{id}/read")
    public Notification markRead(@PathVariable Long id) {
        return service.updateStatus(id, NotificationStatus.READ);
    }

    @PatchMapping("/{id}/unread")
    public Notification markUnread(@PathVariable Long id) {
        return service.updateStatus(id, NotificationStatus.UNREAD);
    }

    @PatchMapping("/{id}/archive")
    public Notification archive(@PathVariable Long id) {
        return service.updateStatus(id, NotificationStatus.ARCHIVED);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
