package com.example.notification.service;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.dto.NotificationStats;
import com.example.notification.model.*;
import com.example.notification.repository.NotificationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@Service
public class NotificationService {
    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public List<Notification> findAll(String status, String type, String search) {
        return repository.findAllByOrderByCreatedAtDesc().stream()
                .filter(n -> status == null || status.isBlank()
                        || n.getStatus().name().equalsIgnoreCase(status))
                .filter(n -> type == null || type.isBlank()
                        || n.getType().name().equalsIgnoreCase(type))
                .filter(n -> search == null || search.isBlank()
                        || contains(n.getTitle(), search) || contains(n.getMessage(), search)
                        || contains(n.getRecipient(), search))
                .toList();
    }

    private boolean contains(String value, String search) {
        return value != null && value.toLowerCase(Locale.ROOT)
                .contains(search.toLowerCase(Locale.ROOT));
    }

    public Notification findById(Long id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Notification not found"));
    }

    public Notification create(CreateNotificationRequest request) {
        Notification notification = new Notification();
        notification.setTitle(request.getTitle().trim());
        notification.setMessage(request.getMessage().trim());
        notification.setType(request.getType());
        notification.setRecipient(request.getRecipient().trim());
        notification.setStatus(NotificationStatus.UNREAD);
        return repository.save(notification);
    }

    public Notification updateStatus(Long id, NotificationStatus status) {
        Notification notification = findById(id);
        notification.setStatus(status);
        return repository.save(notification);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }

    public NotificationStats stats() {
        return new NotificationStats(
                repository.count(),
                repository.countByStatus(NotificationStatus.UNREAD),
                repository.countByStatus(NotificationStatus.READ),
                repository.countByStatus(NotificationStatus.ARCHIVED)
        );
    }
}
